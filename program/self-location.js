// Visitor's own location, drawn inside the current city model.
// Coordinates stay in this page. Nothing here is sent, stored, or written
// into the address bar, storage, cookies, or analytics.
// The pulsing dot is updated from the viewer's existing render loop (tick).
// This file does not start its own animation loop.

import { MODEL_GEO, isCalibrated, markerReady, classifyCoverage, isInsideCoverage, nearestPerimeter, wgs84ToWorld } from "./model-geo.js?v=9";

// A phone can use GPS. A laptop often cannot, and a precise request then
// fails even though a Wi-Fi position is available. Try precise first, then
// the coarser one, so a pin can still be drawn.
const GEO_PRECISE = Object.freeze({
  enableHighAccuracy: true,
  timeout: 12000,
  maximumAge: 5000,
});
const GEO_COARSE = Object.freeze({
  enableHighAccuracy: false,
  timeout: 20000,
  maximumAge: 120000,
});

const FRESH_MS = 60000;
const PIN_PIXELS = 46;
// Sprite center is measured from the bottom. This keeps the pin tip on the point.
const PIN_ANCHOR_Y = 10 / 128;
const PIN_RED = "#e84838";

const STATUS_COPY = {
  locating: {
    en: "Finding your location…",
    ja: "現在地を探しています…",
    he: "מחפש את המיקום שלך…",
  },
  inside: {
    en: "You are inside the modeled area",
    ja: "モデルの対象エリア内にいます",
    he: "המיקום שלך נמצא בתוך אזור המודל",
  },
  outside: {
    en: "Outside model · {d} to model edge",
    ja: "モデルの外 · 端まで{d}",
    he: "מחוץ למודל · {d} עד קצה המודל",
  },
  outsideAbout: {
    en: "Outside model · about {d} to model edge",
    ja: "モデルの外 · 端までおよそ{d}",
    he: "מחוץ למודל · בערך {d} עד קצה המודל",
  },
  outsideUnknown: {
    en: "Outside model · distance approximate",
    ja: "モデルの外 · 距離は概算です",
    he: "מחוץ למודל · המרחק משוער",
  },
  edge: {
    en: "Near model edge · location approximate",
    ja: "モデルの端の近く · 位置は概算です",
    he: "ליד קצה המודל · המיקום משוער",
  },
  unknown: {
    en: "Location approximate · accuracy unavailable",
    ja: "位置は概算です · 精度がありません",
    he: "המיקום משוער · דיוק לא זמין",
  },
  uncalibrated: {
    en: "Location not calibrated for this model",
    ja: "このモデルの現在地はまだ調整されていません",
    he: "המיקום לא מכויל למודל הזה",
  },
  denied: {
    en: "Location is blocked. Allow it for this site in your browser settings.",
    ja: "位置情報が拒否されています。ブラウザの設定でこのサイトを許可してください。",
    he: "הגישה למיקום חסומה. אפשרו אותה לאתר זה בהגדרות הדפדפן.",
  },
  unavailable: {
    en: "Your position is unavailable.",
    ja: "現在地を取得できません。",
    he: "המיקום לא זמין.",
  },
  timeout: {
    en: "Location took too long.",
    ja: "現在地の取得に時間がかかりすぎました。",
    he: "איתור המיקום ארך יותר מדי.",
  },
  insecure: {
    en: "Location needs a secure page.",
    ja: "現在地には保護されたページが必要です。",
    he: "המיקום זמין רק בדף מאובטח.",
  },
  gesture: {
    en: "Tap Allow location. The browser will then ask.",
    ja: "「位置情報を許可」を押すと、ブラウザが確認します。",
    he: "לחצו על אפשר מיקום. הדפדפן יבקש אישור.",
  },
  stale: {
    en: "Location out of date",
    ja: "現在地の情報が古くなっています",
    he: "המיקום אינו עדכני",
  },
  unsupported: {
    en: "This browser cannot share your location.",
    ja: "このブラウザでは現在地を使えません。",
    he: "הדפדפן הזה לא יכול לשתף את המיקום.",
  },
};

const ACTION_COPY = {
  allow: {
    en: "Allow location",
    ja: "位置情報を許可",
    he: "אפשר מיקום",
  },
  retry: {
    en: "Retry",
    ja: "再試行",
    he: "נסו שוב",
  },
};

function pageLang() {
  const lang = document.documentElement.lang;
  if (lang === "ja" || lang === "he") return lang;
  return "en";
}

function fill(text, vars) {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, key) => (vars[key] == null ? match : String(vars[key])));
}

function formatDistance(meters, lang, precise) {
  const value = Math.max(0, meters);
  let text;
  if (!precise) {
    if (value >= 100000) text = String(Math.round(value / 1000));
    else if (value >= 1000) text = (Math.round(value / 100) / 10).toFixed(1);
    else text = String(Math.max(10, Math.round(value / 10) * 10));
  } else if (value >= 100000) {
    text = String(Math.round(value / 1000));
  } else if (value >= 1000) {
    text = (Math.round(value / 100) / 10).toFixed(1);
  } else {
    text = String(Math.round(value));
  }
  const km = value >= 1000;
  if (km) return lang === "he" ? text + " ק״מ" : text + " km";
  return lang === "he" ? text + " מ׳" : text + " m";
}

export function createSelfLocation({
  THREE,
  scene,
  camera,
  stage,
  statusEl,
  distanceEl,
  floatPinEl,
  allowBtn,
  requestRender,
  getModelRoot,
  boundsOf,
}) {
  const raycaster = new THREE.Raycaster();
  const origin = new THREE.Vector3();
  const down = new THREE.Vector3(0, -1, 0);
  const warned = new Set();

  let currentKey = null;
  let currentEntry = null;
  let currentNorth = null;
  let viewerActive = false;
  let meshReady = false;
  let tracking = false;
  let session = 0;
  let watchId = null;
  let lastFix = null;
  let staleShown = false;
  let group = null;
  let dot = null;
  let ring = null;
  let hereMap = null;
  let edgeRim = null;
  let outsidePoint = null;
  let freshTimer = 0;
  const ndc = new THREE.Vector3();

  function paint(el, pack, vars) {
    el.dataset.en = fill(pack.en, vars);
    el.dataset.ja = fill(pack.ja, vars);
    el.dataset.he = fill(pack.he, vars);
    el.textContent = el.dataset[pageLang()] || el.dataset.en;
  }

  function setStatus(key, vars) {
    const pack = STATUS_COPY[key];
    if (!pack) return;
    const next = fill(pack[pageLang()] || pack.en, vars);
    if (!statusEl.hidden && statusEl.dataset.state === key && statusEl.textContent === next) return;
    statusEl.dataset.state = key;
    paint(statusEl, pack, vars);
    statusEl.hidden = false;
  }

  function hideStatus() {
    statusEl.hidden = true;
    statusEl.textContent = "";
    delete statusEl.dataset.en;
    delete statusEl.dataset.ja;
    delete statusEl.dataset.he;
    delete statusEl.dataset.state;
  }

  function distanceTextEl() {
    if (!distanceEl) return null;
    return distanceEl.querySelector(".city-viewer-distance-text") || distanceEl;
  }

  function hideOutsidePin() {
    outsidePoint = null;
    if (floatPinEl) floatPinEl.hidden = true;
  }

  function hideDistance() {
    const text = distanceTextEl();
    if (distanceEl) distanceEl.hidden = true;
    if (text) {
      text.textContent = "";
      delete text.dataset.en;
      delete text.dataset.ja;
      delete text.dataset.he;
    }
    hideOutsidePin();
  }

  function showOutsidePin(nearest) {
    outsidePoint = { fallback: true };
    if (nearest && currentEntry) {
      const world = wgs84ToWorld(currentEntry, nearest.lat, nearest.lon);
      if (world && Number.isFinite(world.x) && Number.isFinite(world.z)) {
        outsidePoint = { x: world.x, z: world.z, fallback: false };
      }
    }
    if (floatPinEl) floatPinEl.hidden = false;
    layoutFloatPin();
  }

  function showAction(mode) {
    if (!allowBtn) return;
    const label = allowBtn.querySelector("span");
    if (!mode) {
      allowBtn.hidden = true;
      delete allowBtn.dataset.mode;
      return;
    }
    paint(label, ACTION_COPY[mode] || ACTION_COPY.allow);
    allowBtn.dataset.mode = mode;
    allowBtn.hidden = false;
  }

  function setDistance(meters, approximate) {
    const text = distanceTextEl();
    if (!distanceEl || !text) return;
    const pack = approximate ? STATUS_COPY.outsideAbout : STATUS_COPY.outside;
    const vars = {
      d: formatDistance(meters, pageLang(), !approximate),
    };
    const next = fill(pack[pageLang()] || pack.en, vars);
    if (!distanceEl.hidden && text.textContent === next) return;
    text.dataset.en = fill(pack.en, { d: formatDistance(meters, "en", !approximate) });
    text.dataset.ja = fill(pack.ja, { d: formatDistance(meters, "ja", !approximate) });
    text.dataset.he = fill(pack.he, { d: formatDistance(meters, "he", !approximate) });
    text.textContent = text.dataset[pageLang()] || text.dataset.en;
    distanceEl.hidden = false;
  }

  function setOutsideUnknown() {
    const text = distanceTextEl();
    if (!distanceEl || !text) return;
    const pack = STATUS_COPY.outsideUnknown;
    const next = pack[pageLang()] || pack.en;
    if (!distanceEl.hidden && text.textContent === next) return;
    paint(text, pack);
    distanceEl.hidden = false;
  }

  function disposeMaterial(material) {
    if (!material) return;
    if (material.map) material.map.dispose();
    material.dispose();
  }

  function dropMarker() {
    if (!group) return;
    scene.remove(group);
    group.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      const materials = obj.material
        ? (Array.isArray(obj.material) ? obj.material : [obj.material])
        : [];
      materials.forEach(disposeMaterial);
    });
    group = null;
    dot = null;
    ring = null;
    hereMap = null;
    edgeRim = null;
  }

  function makeMap(draw) {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    draw(canvas.getContext("2d"));
    const texture = new THREE.CanvasTexture(canvas);
    if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  }

  function drawLocationPin(ctx) {
    ctx.clearRect(0, 0, 128, 128);
    const cx = 64;
    const cy = 44;
    ctx.fillStyle = "rgba(20, 16, 16, 0.2)";
    ctx.beginPath();
    ctx.ellipse(cx, 120, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PIN_RED;
    ctx.beginPath();
    ctx.arc(cx, cy, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy + 22);
    ctx.lineTo(cx, 118);
    ctx.lineTo(cx + 16, cy + 22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  function ensureMarker() {
    if (group) return;
    hereMap = makeMap(drawLocationPin);

    dot = new THREE.Sprite(new THREE.SpriteMaterial({
      map: hereMap,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    }));
    dot.center.set(0.5, 0.5);
    dot.renderOrder = 10000;

    ring = new THREE.Mesh(
      new THREE.RingGeometry(0.82, 1, 64),
      new THREE.MeshBasicMaterial({
        color: 0xd3122a,
        transparent: true,
        opacity: 0.4,
        depthTest: false,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.renderOrder = 9990;

    group = new THREE.Group();
    group.name = "self-location";
    group.add(ring);
    group.add(dot);
    group.traverse((obj) => {
      obj.raycast = () => {};
      obj.frustumCulled = false;
    });
    scene.add(group);
  }

  function groundY(x, z) {
    const root = getModelRoot();
    if (!root) return null;
    const box = boundsOf(root);
    if (!box || box.isEmpty()) return null;
    const span = Math.max(box.max.y - box.min.y, 1);
    origin.set(x, box.max.y + span + 10, z);
    raycaster.set(origin, down);
    raycaster.far = origin.y - box.min.y + span + 20;
    const hits = raycaster.intersectObject(root, true);
    let y = null;
    for (let i = 0; i < hits.length; i++) {
      const hy = hits[i].point.y;
      if (Number.isFinite(hy) && (y === null || hy < y)) y = hy;
    }
    if (y === null) y = box.min.y;
    return y;
  }

  function place(world, accuracyM, metersPerUnit, kind) {
    const y = groundY(world.x, world.z);
    if (y == null) return false;
    ensureMarker();
    const lift = 0.4 / metersPerUnit;
    const edge = kind === "edge";
    edgeRim = null;
    if (edge) {
      const box = boundsOf(getModelRoot());
      const yTop = y + lift;
      edgeRim = {
        x: world.x,
        z: world.z,
        yTop,
        yBot: box && !box.isEmpty() ? box.min.y + lift : yTop,
        cx: box && !box.isEmpty() ? (box.min.x + box.max.x) / 2 : world.x,
        cz: box && !box.isEmpty() ? (box.min.z + box.max.z) / 2 : world.z,
      };
    }
    group.position.set(world.x, edge ? edgeRim.yTop : y + lift, world.z);
    dot.material.map = hereMap;
    dot.center.set(0.5, PIN_ANCHOR_Y);
    dot.material.opacity = 1;
    dot.material.needsUpdate = true;
    const radius = !edge && typeof accuracyM === "number" && Number.isFinite(accuracyM) && accuracyM > 0
      ? accuracyM / metersPerUnit
      : 0;
    ring.visible = radius > 0;
    ring.material.opacity = 0.4;
    if (radius > 0) ring.scale.set(radius, radius, radius);
    dot.position.set(0, 0.8 / metersPerUnit, 0);
    return true;
  }

  function modelIsReady() {
    const ready = markerReady(currentEntry, currentNorth);
    if (currentKey && isCalibrated(currentEntry) && !ready && !warned.has(currentKey)) {
      warned.add(currentKey);
      console.warn(
        "Forumetro: location stays off for " + currentKey
        + " until northDegrees matches VERIFIED_NORTH (" + currentNorth
        + "). That rotation is applied once, inside the coordinate conversion."
      );
    }
    return ready;
  }

  function fixAge(fix) {
    if (!fix || !Number.isFinite(fix.time)) return Infinity;
    return Date.now() - fix.time;
  }

  function knownAccuracy(value) {
    return typeof value === "number" && Number.isFinite(value) && value >= 0;
  }

  function clearWatch() {
    if (watchId != null && navigator.geolocation && typeof navigator.geolocation.clearWatch === "function") {
      navigator.geolocation.clearWatch(watchId);
    }
    watchId = null;
  }

  function stopWatch() {
    session += 1;
    tracking = false;
    clearWatch();
  }

  function forgetFix() {
    lastFix = null;
    staleShown = false;
    dropMarker();
    hideDistance();
    showAction(null);
    requestRender();
  }

  function noteStale() {
    if (staleShown) return;
    staleShown = true;
    dropMarker();
    hideDistance();
    setStatus("stale");
    requestRender();
  }

  function ensureFreshTimer() {
    if (freshTimer) return;
    freshTimer = window.setInterval(() => {
      if (!tracking || !lastFix || document.hidden) return;
      if (fixAge(lastFix) < FRESH_MS) return;
      noteStale();
    }, 1000);
  }

  function beginWatch(fromGesture) {
    if (!viewerActive || !meshReady || document.hidden) return;
    if (!modelIsReady()) {
      stopWatch();
      dropMarker();
      hideDistance();
      setStatus("uncalibrated");
      showAction(null);
      return;
    }
    if (!window.isSecureContext) {
      stopWatch();
      forgetFix();
      setStatus("insecure");
      return;
    }
    if (!navigator.geolocation || typeof navigator.geolocation.watchPosition !== "function") {
      setStatus("unsupported");
      showAction(null);
      return;
    }
    if (fromGesture) {
      startWatch(true);
      return;
    }
    if (!navigator.permissions || typeof navigator.permissions.query !== "function") {
      startWatch(false);
      return;
    }
    navigator.permissions.query({ name: "geolocation" }).then((status) => {
      if (!viewerActive || !meshReady || document.hidden) return;
      if (status && status.state === "denied") {
        stopWatch();
        dropMarker();
        hideDistance();
        setStatus("denied");
        showAction(null);
        return;
      }
      startWatch(false);
    }).catch(() => {
      startWatch(false);
    });
  }

  function openWatch(token, gestured, options, allowCoarse) {
    try {
      watchId = navigator.geolocation.watchPosition(
        (position) => {
          if (token === session) onFix(position);
        },
        (error) => {
          if (token !== session) return;
          const code = error && error.code;
          if (allowCoarse && (code === 2 || code === 3)) {
            clearWatch();
            setStatus("locating");
            openWatch(token, gestured, GEO_COARSE, false);
            return;
          }
          onError(error, gestured);
        },
        options
      );
    } catch (e) {
      if (token !== session) return;
      if (allowCoarse) {
        openWatch(token, gestured, GEO_COARSE, false);
        return;
      }
      onError({ code: 2 }, gestured);
    }
  }

  function startWatch(fromGesture) {
    if (watchId != null && !fromGesture) {
      if (lastFix) applyFix();
      return;
    }
    if (watchId != null) clearWatch();
    showAction(null);
    tracking = true;
    ensureFreshTimer();
    session += 1;
    const token = session;
    const gestured = Boolean(fromGesture);
    if (lastFix && !fromGesture) applyFix();
    else if (!lastFix) setStatus("locating");
    openWatch(token, gestured, GEO_PRECISE, true);
  }

  function onVisibility() {
    if (document.visibilityState === "hidden") {
      stopWatch();
      dropMarker();
      hideDistance();
      requestRender();
      return;
    }
    if (!viewerActive || !meshReady) return;
    if (lastFix && fixAge(lastFix) >= FRESH_MS) noteStale();
    beginWatch(false);
  }

  function applyFix() {
    if (!meshReady || !viewerActive || document.hidden || !lastFix) return;
    if (!modelIsReady()) {
      dropMarker();
      hideDistance();
      setStatus("uncalibrated");
      requestRender();
      return;
    }
    if (fixAge(lastFix) >= FRESH_MS) {
      noteStale();
      return;
    }
    staleShown = false;
    const kind = classifyCoverage(currentEntry, lastFix.lat, lastFix.lon, lastFix.accuracy);
    const nearest = nearestPerimeter(currentEntry, lastFix.lat, lastFix.lon);
    const metersPerUnit = currentEntry.metersPerUnit;
    const rawInside = isInsideCoverage(currentEntry, lastFix.lat, lastFix.lon);
    hideDistance();
    showAction(null);
    if (kind === "outside" || (kind === "unknown" && !rawInside)) {
      dropMarker();
      hideStatus();
      if (kind === "unknown" || !nearest || !Number.isFinite(nearest.distanceM)) setOutsideUnknown();
      else {
        const uncertain = nearest.ambiguous
          || (knownAccuracy(lastFix.accuracy) && lastFix.accuracy > Math.max(50, nearest.distanceM * 0.2));
        setDistance(nearest.distanceM, uncertain);
      }
      showOutsidePin(nearest);
      requestRender();
      return;
    }
    if (kind === "edge") {
      const target = rawInside || !nearest
        ? { lat: lastFix.lat, lon: lastFix.lon }
        : nearest;
      const world = wgs84ToWorld(currentEntry, target.lat, target.lon);
      const ringMeters = rawInside ? lastFix.accuracy : 0;
      const markerKind = rawInside ? "here" : "edge";
      if (!world || !place(world, ringMeters, metersPerUnit, markerKind)) {
        dropMarker();
        setStatus("edge");
        requestRender();
        return;
      }
      setStatus("edge");
      requestRender();
      return;
    }
    if (kind === "unknown") {
      const world = wgs84ToWorld(currentEntry, lastFix.lat, lastFix.lon);
      if (!world || !place(world, 0, metersPerUnit, "here")) {
        dropMarker();
        setStatus("unknown");
        requestRender();
        return;
      }
      setStatus("unknown");
      requestRender();
      return;
    }
    const world = wgs84ToWorld(currentEntry, lastFix.lat, lastFix.lon);
    if (!world || !place(world, lastFix.accuracy, metersPerUnit, "here")) {
      dropMarker();
      setStatus("locating");
      return;
    }
    hideStatus();
    requestRender();
  }

  function onFix(position) {
    const coords = position && position.coords;
    const stamp = position && position.timestamp;
    const latOk = coords && Number.isFinite(coords.latitude) && coords.latitude >= -90 && coords.latitude <= 90;
    const lonOk = coords && Number.isFinite(coords.longitude) && coords.longitude >= -180 && coords.longitude <= 180;
    if (!latOk || !lonOk || !Number.isFinite(stamp)) {
      if (!lastFix) {
        dropMarker();
        setStatus("unavailable");
        showAction("retry");
      }
      return;
    }
    if (lastFix && stamp < lastFix.time) return;
    if (stamp > Date.now() + 60000) return;
    lastFix = {
      lat: coords.latitude,
      lon: coords.longitude,
      accuracy: knownAccuracy(coords.accuracy) ? coords.accuracy : null,
      time: stamp,
    };
    staleShown = false;
    applyFix();
  }

  function onError(error, fromGesture) {
    const code = error && error.code;
    const fresh = lastFix && fixAge(lastFix) < FRESH_MS;
    if (code === 1) {
      stopWatch();
      if (!fromGesture) {
        dropMarker();
        hideDistance();
        setStatus("gesture");
        showAction("allow");
        return;
      }
      dropMarker();
      hideDistance();
      setStatus("denied");
      showAction(null);
      return;
    }
    if (fresh) return;
    dropMarker();
    hideDistance();
    setStatus(code === 3 ? "timeout" : "unavailable");
    showAction("retry");
  }

  function projectNdc(x, y, z) {
    ndc.set(x, y, z);
    ndc.project(camera);
    return { x: ndc.x, y: ndc.y, z: ndc.z };
  }

  function stagePoint(ndcPoint) {
    const width = stage.clientWidth || 1;
    const height = stage.clientHeight || 1;
    return {
      x: (ndcPoint.x * 0.5 + 0.5) * width,
      y: (-ndcPoint.y * 0.5 + 0.5) * height,
    };
  }

  // The distance text stays in the corner. The pin itself sits on the
  // canvas, just past the model, on the side closest to the person.
  function layoutFloatPin() {
    if (!floatPinEl || !outsidePoint || !camera) return;
    const root = getModelRoot();
    const box = root && boundsOf(root);
    const width = stage.clientWidth || 1;
    const height = stage.clientHeight || 1;
    if (!box || box.isEmpty()) {
      floatPinEl.hidden = true;
      return;
    }
    const corners = [];
    const xs = [box.min.x, box.max.x];
    const ys = [box.min.y, box.max.y];
    const zs = [box.min.z, box.max.z];
    for (let ix = 0; ix < xs.length; ix++) {
      for (let iy = 0; iy < ys.length; iy++) {
        for (let iz = 0; iz < zs.length; iz++) {
          const projected = projectNdc(xs[ix], ys[iy], zs[iz]);
          if (!Number.isFinite(projected.x) || !Number.isFinite(projected.y) || projected.z > 1) continue;
          corners.push(stagePoint(projected));
        }
      }
    }
    if (!corners.length) {
      floatPinEl.hidden = true;
      return;
    }
    let minX = corners[0].x;
    let maxX = corners[0].x;
    let minY = corners[0].y;
    let maxY = corners[0].y;
    for (let i = 1; i < corners.length; i++) {
      minX = Math.min(minX, corners[i].x);
      maxX = Math.max(maxX, corners[i].x);
      minY = Math.min(minY, corners[i].y);
      maxY = Math.max(maxY, corners[i].y);
    }
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    let dirX = 0;
    let dirY = -1;
    if (!outsidePoint.fallback) {
      const y = (box.min.y + box.max.y) / 2;
      const edge = projectNdc(outsidePoint.x, y, outsidePoint.z);
      if (Number.isFinite(edge.x) && Number.isFinite(edge.y) && edge.z <= 1) {
        const spot = stagePoint(edge);
        dirX = spot.x - centerX;
        dirY = spot.y - centerY;
      }
    }
    const length = Math.hypot(dirX, dirY) || 1;
    dirX /= length;
    dirY /= length;
    const halfW = Math.max((maxX - minX) / 2, 1);
    const halfH = Math.max((maxY - minY) / 2, 1);
    const toEdge = Math.min(
      Math.abs(dirX) > 0.001 ? halfW / Math.abs(dirX) : Infinity,
      Math.abs(dirY) > 0.001 ? halfH / Math.abs(dirY) : Infinity
    );
    let x = centerX + dirX * (toEdge + 28);
    let y = centerY + dirY * (toEdge + 28);
    x = Math.min(width - 16, Math.max(16, x));
    y = Math.min(height - 8, Math.max(40, y));
    floatPinEl.hidden = false;
    floatPinEl.style.left = x + "px";
    floatPinEl.style.top = y + "px";
  }

  // The gray base is a vertical wall at the same ground edge. On the near
  // side its bottom is the outline you see; on the far side the top is.
  function outerRimY() {
    if (!edgeRim) return null;
    const center = projectNdc(edgeRim.cx, edgeRim.yTop, edgeRim.cz);
    const top = projectNdc(edgeRim.x, edgeRim.yTop, edgeRim.z);
    const bottom = projectNdc(edgeRim.x, edgeRim.yBot, edgeRim.z);
    const points = [center, top, bottom];
    if (points.some((point) => !Number.isFinite(point.x) || !Number.isFinite(point.y))) return edgeRim.yTop;
    const fromCenter = (point) => (point.x - center.x) ** 2 + (point.y - center.y) ** 2;
    return fromCenter(bottom) > fromCenter(top) ? edgeRim.yBot : edgeRim.yTop;
  }

  function tick() {
    layoutFloatPin();
    if (!dot || !group || !camera) return;
    if (edgeRim) {
      const y = outerRimY();
      if (y != null) group.position.y = y;
    }
    const height = Math.max(stage.clientHeight || 1, 1);
    const dist = Math.max(camera.position.distanceTo(group.position), 0.5);
    const worldH = 2 * Math.tan((camera.fov * Math.PI) / 360) * dist;
    dot.center.set(0.5, PIN_ANCHOR_Y);
    const pulse = edgeRim ? 1 : 1 + 0.12 * Math.sin(performance.now() * 0.005);
    const size = worldH * (PIN_PIXELS / height) * pulse;
    const lift = currentEntry && currentEntry.metersPerUnit > 0 ? 0.8 / currentEntry.metersPerUnit : 0.8;
    dot.position.set(0, lift, 0);
    dot.scale.set(size, size, 1);
  }

  if (allowBtn) {
    allowBtn.addEventListener("click", () => {
      showAction(null);
      beginWatch(true);
    });
  }
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("pagehide", () => {
    viewerActive = false;
    stopWatch();
    forgetFix();
    hideStatus();
  });

  return {
    bindModel(key, verifiedNorth) {
      dropMarker();
      hideDistance();
      showAction(null);
      meshReady = false;
      currentKey = key || null;
      currentEntry = key && Object.prototype.hasOwnProperty.call(MODEL_GEO, key) ? MODEL_GEO[key] : null;
      currentNorth = typeof verifiedNorth === "number" && Number.isFinite(verifiedNorth) ? verifiedNorth : null;
      if (!modelIsReady()) {
        stopWatch();
        setStatus("uncalibrated");
        return;
      }
      hideStatus();
    },
    dropMarker,
    reapply() {
      meshReady = true;
      beginWatch(false);
    },
    noteFailed() {
      meshReady = false;
      stopWatch();
      forgetFix();
      hideStatus();
    },
    deactivate() {
      viewerActive = false;
      stopWatch();
      forgetFix();
      hideStatus();
    },
    resumeIdle() {
      viewerActive = true;
      if (!currentKey) {
        hideStatus();
        hideDistance();
        showAction(null);
        return;
      }
      beginWatch(false);
    },
    tick,
  };
}
