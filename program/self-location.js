// Visitor's own location, drawn inside the current city model.
// Coordinates stay in this page. Nothing here is sent, stored, or written
// into the address bar, storage, cookies, or analytics.
// The pulsing dot is updated from the viewer's existing render loop (tick).
// This file does not start its own animation loop.

import { MODEL_GEO, isCalibrated, markerReady, classifyCoverage, isInsideCoverage, nearestPerimeter, wgs84ToWorld } from "./model-geo.js?v=12";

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
  off: {
    en: "Location off",
    ja: "位置情報オフ",
    he: "המיקום כבוי",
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
  arrowEl,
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
  let tabOpen = false;
  let armOnReady = false;
  let blocked = false;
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
  let groundRoot = null;
  let groundMeshes = null;
  let buildingRoot = null;
  let buildingMeshes = null;
  let onRoof = false;
  let outsideAim = null;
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

  function hideEdgeArrow() {
    outsideAim = null;
    if (arrowEl) arrowEl.hidden = true;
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
    hideEdgeArrow();
  }

  function showEdgeArrow() {
    outsideAim = { fallback: true };
    if (lastFix && currentEntry) {
      const world = wgs84ToWorld(currentEntry, lastFix.lat, lastFix.lon);
      if (world && Number.isFinite(world.x) && Number.isFinite(world.z)) {
        outsideAim = { x: world.x, z: world.z, fallback: false };
      }
    }
    if (arrowEl) arrowEl.hidden = false;
    layoutEdgeArrow();
  }

  function showLocationOff(action) {
    stopWatch();
    dropMarker();
    hideDistance();
    // Location is on by default, so no "Location off" note; any action button stays.
    hideStatus();
    showAction(action || null);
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

  // Streets, parks and water. The gray base, buildings and trees are not
  // the ground: a hit on the base would drop the pin underneath the model.
  function isGroundMesh(obj) {
    if (!obj.isMesh || obj.isInstancedMesh) return false;
    const own = (obj.name || "").toLowerCase();
    if (own === "skirt" || own === "rim" || own === "terrain_rim" || own === "edges") return false;
    let node = obj;
    while (node) {
      const name = (node.name || "").toLowerCase();
      if (name === "trees" || name === "buildings" || name === "public transport" || name.indexOf("transit") >= 0) return false;
      if (name === "terrain" || name === "nature" || name === "ground") return true;
      node = node.parent;
    }
    return own === "terrain";
  }

  function meshesForGround() {
    const root = getModelRoot();
    if (!root) return null;
    if (root !== groundRoot || !groundMeshes) {
      groundRoot = root;
      groundMeshes = [];
      root.updateMatrixWorld(true);
      root.traverse((obj) => {
        if (isGroundMesh(obj)) groundMeshes.push(obj);
      });
    }
    return groundMeshes;
  }

  // Building volumes: everything under a "buildings" or "buildings_*" node,
  // without their outline meshes.
  function isBuildingMesh(obj) {
    if (!obj.isMesh) return false;
    const own = (obj.name || "").toLowerCase();
    if (own === "edges" || own === "outlines") return false;
    let node = obj;
    while (node) {
      const name = (node.name || "").toLowerCase();
      if (name === "buildings" || name.indexOf("buildings_") === 0) return true;
      node = node.parent;
    }
    return false;
  }

  function meshesForBuildings() {
    const root = getModelRoot();
    if (!root) return null;
    if (root !== buildingRoot || !buildingMeshes) {
      buildingRoot = root;
      buildingMeshes = [];
      onRoof = false;
      root.updateMatrixWorld(true);
      root.traverse((obj) => {
        if (isBuildingMesh(obj)) buildingMeshes.push(obj);
      });
    }
    return buildingMeshes;
  }

  // Roof height when the visitor is clearly inside a building, otherwise null.
  // GPS drifts most among towers, so the pin only goes up when the whole inner
  // part of the accuracy circle is over buildings: the fix itself and eight
  // points around it at half the reported accuracy (3 to 12 m). A pin that is
  // already on a roof stays there while the fix is still over a building, so it
  // does not flick between street and roof. Accuracy worse than 40 m, or none,
  // keeps the pin on the ground.
  const ROOF_MAX_ACCURACY_M = 40;
  function roofY(x, z, accuracyM, metersPerUnit) {
    if (!(accuracyM > 0) || accuracyM > ROOF_MAX_ACCURACY_M || !(metersPerUnit > 0)) {
      onRoof = false;
      return null;
    }
    const root = getModelRoot();
    const meshes = meshesForBuildings();
    if (!root || !meshes || !meshes.length) return null;
    const box = boundsOf(root);
    if (!box || box.isEmpty()) return null;
    const top = box.max.y + 20;
    const depth = top - box.min.y + 40;
    const y = highestHit(x, z, meshes, top, depth);
    if (y == null) {
      onRoof = false;
      return null;
    }
    if (!onRoof) {
      const r = Math.min(12, Math.max(3, accuracyM * 0.5)) / metersPerUnit;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        if (highestHit(x + Math.cos(a) * r, z + Math.sin(a) * r, meshes, top, depth) == null) return null;
      }
    }
    onRoof = true;
    return y;
  }

  function highestHit(x, z, meshes, top, depth) {
    origin.set(x, top, z);
    raycaster.set(origin, down);
    raycaster.far = depth;
    const hits = raycaster.intersectObjects(meshes, false);
    let y = null;
    for (let i = 0; i < hits.length; i++) {
      const hy = hits[i].point.y;
      if (Number.isFinite(hy) && (y === null || hy > y)) y = hy;
    }
    return y;
  }

  // Height of the visible ground at this spot. Once a person is inside the
  // model radius, the pin uses this so it travels on the surface, including
  // where the circle meets the vertical edge.
  function groundY(x, z) {
    const root = getModelRoot();
    const meshes = meshesForGround();
    if (!root || !meshes || !meshes.length) return null;
    const box = boundsOf(root);
    if (!box || box.isEmpty()) return null;
    const top = box.max.y + 20;
    const depth = top - box.min.y + 40;
    let y = highestHit(x, z, meshes, top, depth);
    if (y != null) return y;
    const cx = (box.min.x + box.max.x) / 2;
    const cz = (box.min.z + box.max.z) / 2;
    const dx = cx - x;
    const dz = cz - z;
    const len = Math.hypot(dx, dz) || 1;
    for (let d = 2; d <= 40; d += 2) {
      y = highestHit(x + (dx / len) * d, z + (dz / len) * d, meshes, top, depth);
      if (y != null) return y;
    }
    return null;
  }

  function place(world, accuracyM, metersPerUnit, kind) {
    const ground = groundY(world.x, world.z);
    if (ground == null) return false;
    const roof = kind === "here" ? roofY(world.x, world.z, accuracyM, metersPerUnit) : null;
    if (kind !== "here") onRoof = false;
    const y = roof != null && roof > ground ? roof : ground;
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
    if (!tabOpen || !viewerActive || document.hidden) return;
    if (blocked) {
      showLocationOff(null);
      return;
    }
    if (!meshReady) return;
    if (!modelIsReady()) {
      armOnReady = false;
      stopWatch();
      dropMarker();
      hideDistance();
      setStatus("uncalibrated");
      showAction(null);
      return;
    }
    if (!window.isSecureContext || !navigator.geolocation || typeof navigator.geolocation.watchPosition !== "function") {
      showLocationOff(null);
      return;
    }
    const opening = Boolean(fromGesture) || armOnReady;
    if (opening) {
      armOnReady = false;
      startWatch(true);
      return;
    }
    if (!navigator.permissions || typeof navigator.permissions.query !== "function") {
      startWatch(false);
      return;
    }
    navigator.permissions.query({ name: "geolocation" }).then((status) => {
      if (!tabOpen || !viewerActive || !meshReady || document.hidden) return;
      if (status && status.state === "denied") {
        blocked = true;
        showLocationOff(null);
        return;
      }
      startWatch(false);
    }).catch(() => {
      if (!tabOpen) return;
      startWatch(false);
    });
  }

  function setTabOpen(open) {
    const next = Boolean(open);
    if (tabOpen === next) {
      if (next) beginWatch(false);
      return;
    }
    tabOpen = next;
    if (!tabOpen) {
      armOnReady = false;
      stopWatch();
      dropMarker();
      hideDistance();
      hideStatus();
      showAction(null);
      requestRender();
      return;
    }
    armOnReady = true;
    beginWatch(true);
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
    if (lastFix && fixAge(lastFix) < FRESH_MS) applyFix();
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
    if (!tabOpen || !viewerActive || !meshReady) return;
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
      showEdgeArrow();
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
      if (!fromGesture) {
        showLocationOff("allow");
        return;
      }
      blocked = true;
      showLocationOff(null);
      return;
    }
    if (fresh) return;
    showLocationOff("retry");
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

  // Outside the model there is no pin. A small arrow sits on the canvas
  // edge, on the person's side, and points back toward the model.
  function layoutEdgeArrow() {
    if (!arrowEl || !outsideAim || !camera) return;
    const root = getModelRoot();
    const box = root && boundsOf(root);
    const width = stage.clientWidth || 1;
    const height = stage.clientHeight || 1;
    if (!box || box.isEmpty()) {
      arrowEl.hidden = true;
      return;
    }
    const midY = (box.min.y + box.max.y) / 2;
    const center = projectNdc((box.min.x + box.max.x) / 2, midY, (box.min.z + box.max.z) / 2);
    if (!Number.isFinite(center.x) || !Number.isFinite(center.y) || center.z > 1) {
      arrowEl.hidden = true;
      return;
    }
    const centerPt = stagePoint(center);
    let dirX = 0;
    let dirY = -1;
    if (!outsideAim.fallback) {
      const user = projectNdc(outsideAim.x, midY, outsideAim.z);
      if (Number.isFinite(user.x) && Number.isFinite(user.y) && user.z <= 1) {
        const userPt = stagePoint(user);
        dirX = userPt.x - centerPt.x;
        dirY = userPt.y - centerPt.y;
      }
    }
    const length = Math.hypot(dirX, dirY) || 1;
    dirX /= length;
    dirY /= length;
    // Keep the whole pin inside the picture. The longest reach of the
    // rotated pin is half its diagonal, plus a small margin.
    const reach = Math.hypot(28, 40) / 2 + 14;
    const halfW = Math.max(width / 2 - reach, 1);
    const halfH = Math.max(height / 2 - reach, 1);
    const toEdge = Math.min(
      Math.abs(dirX) > 0.001 ? halfW / Math.abs(dirX) : Infinity,
      Math.abs(dirY) > 0.001 ? halfH / Math.abs(dirY) : Infinity
    );
    const x = width / 2 + dirX * toEdge;
    const y = height / 2 + dirY * toEdge;
    const angle = Math.atan2(-dirX, -dirY) * 180 / Math.PI;
    arrowEl.hidden = false;
    arrowEl.style.left = x + "px";
    arrowEl.style.top = y + "px";
    arrowEl.style.transform = "translate(-50%, -50%) rotate(" + angle + "deg)";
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
    layoutEdgeArrow();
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
        if (tabOpen) setStatus("uncalibrated");
        else hideStatus();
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
      if (!tabOpen) return;
      if (!currentKey) {
        hideStatus();
        hideDistance();
        showAction(null);
        return;
      }
      beginWatch(false);
    },
    setTabOpen,
    tick,
  };
}
