import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { createForumetroCompass } from "./forumetro-compass.js?v=1";
import { createSelfLocation } from "./self-location.js?v=25";
import { createModelOnboarding } from "./model-onboarding.js?v=6";

// Geographic north, clockwise from world -Z toward +X.
// Keys are the model path without the ?v= suffix.
// 0 means the urbanSCAN model is north-up: north is world -Z.
// Shibuya’s north-up map matches that same ground axis.
// model-geo.js uses these same keys. Once a model is calibrated, its
// northDegrees must equal the number here. The location marker applies
// that rotation once inside model-geo.js and must not be rotated again.
const VERIFIED_NORTH = new Map([
  ["models/Asakusa-city-model.glb", 0],
  // UrbanSCAN map for this file is north-up. Mesh +Y is the top of that map,
  // and the file turns +Y into world -Z, so north is 0 like the other exports.
  ["models/Kitami.glb", 0],
  ["models/Odaiba-satellite.glb", 0],
  // UrbanSCAN map for this file is north-up. Mesh +Y is the top of that map,
  // and the file turns +Y into world -Z, so north is 0 like the other exports.
  ["models/Roppongi 2.glb", 0],
  ["models/Shibuya-city-model-complete.glb", 0],
  // UrbanSCAN map for this file is north-up. Mesh +Y is the top of that map,
  // and the file turns +Y into world -Z, so north is 0 like the other exports.
  ["models/Shimokitazawa.glb", 0],
  ["models/Shinbashi-Shiodome-city-model.glb", 0],
  ["models/Shinjuku-city-model.glb", 0],
  ["models/Takanawa-Gateway-city-model.glb", 0],
  ["models/Takanawa-Gateway-city.glb", 0],
  // Satellite ground has Tokyo Bay to the east, on the right of the texture.
  // Texture top is mesh +Y, which this file turns into world -Z.
  ["models/Takanawa-Gateway-textured-v3.glb", 0],
  ["models/Tokyo-Hibiya-Ginza.glb", 0],
  ["models/Yutenji.glb", 0],
  // UrbanSCAN map for this file is north-up. Mesh +Y is the top of that map,
  // and the file turns +Y into world -Z, so north is 0 like the other exports.
  ["models/Toranomon Hills.glb", 0],
  ["models/Toranomon-city-model-complete.glb", 0],
]);
function decodedModelPath(url) {
  try {
    return decodeURIComponent(new URL(url, document.baseURI).pathname);
  } catch (e) {
    return "";
  }
}
function northForUrl(url) {
  const path = decodedModelPath(url);
  for (const [key, value] of VERIFIED_NORTH) {
    if (path.endsWith("/" + key)) return value;
  }
  return null;
}

function modelKeyForUrl(url) {
  if (!url) return null;
  try {
    const path = decodedModelPath(url);
    const mark = "/models/";
    const at = path.lastIndexOf(mark);
    if (at < 0) return null;
    return path.slice(at + 1);
  } catch (e) {
    return null;
  }
}

const loader = new GLTFLoader();

function textFor(el) {
  const lang = document.documentElement.lang;
  if (lang === "ja") return el.dataset.ja || el.dataset.en || "";
  if (lang === "he") return el.dataset.he || el.dataset.en || "";
  return el.dataset.en || "";
}

function paintLabels(root) {
  root.querySelectorAll("[data-en]").forEach((el) => {
    const text = textFor(el);
    if (text) el.textContent = text;
  });
}

function create(mount) {
  const root = document.createElement("div");
  root.className = "city-viewer";
  root.innerHTML = `
    <div class="city-viewer-stage">
      <canvas aria-label="3D neighborhood model"></canvas>
      <div class="city-viewer-status" hidden>
        <p class="city-viewer-loading">
          <span data-en="Loading the neighborhood" data-ja="周辺のモデルを読み込んでいます" data-he="טוען את השכונה">Loading the neighborhood</span>
          <span class="city-viewer-pct"></span>
        </p>
        <span class="city-viewer-bar" aria-hidden="true"><span class="city-viewer-bar-fill"></span></span>
      </div>
      <div class="city-viewer-error" hidden>
        <p data-en="The 3D model could not be loaded. Check your connection and try again." data-ja="3Dモデルを読み込めませんでした。通信状況を確認して、もう一度お試しください。" data-he="לא ניתן לטעון את המודל. בדקו את החיבור ונסו שוב.">The 3D model could not be loaded. Check your connection and try again.</p>
        <button type="button" class="city-viewer-retry"><span data-en="Try again" data-ja="もう一度" data-he="נסו שוב">Try again</span></button>
      </div>
      <p class="city-viewer-distance" aria-live="polite" hidden>
        <span class="city-viewer-distance-text"></span>
      </p>
      <span class="city-viewer-edge-arrow" hidden aria-hidden="true">
        <svg viewBox="0 0 24 32" focusable="false">
          <path fill="#e84838" d="M12 1.5a9 9 0 0 0-9 9c0 6.2 9 20 9 20s9-13.8 9-20a9 9 0 0 0-9-9z"></path>
          <circle cx="12" cy="10.5" r="3.2" fill="#fff"></circle>
        </svg>
      </span>
      <p class="city-viewer-geo" role="status" aria-live="polite" hidden></p>
      <button type="button" class="city-viewer-allow" hidden>
        <span data-en="Allow location" data-ja="位置情報を許可" data-he="אפשר מיקום">Allow location</span>
      </button>
    </div>
    <div class="city-viewer-toolbar">
      <button type="button" data-action="reset"><span data-en="Reset view" data-ja="表示を戻す" data-he="איפוס תצוגה">Reset view</span></button>
      <button type="button" data-action="in"><span data-en="Zoom in" data-ja="拡大" data-he="התקרבות">Zoom in</span></button>
      <button type="button" data-action="out"><span data-en="Zoom out" data-ja="縮小" data-he="התרחקות">Zoom out</span></button>
      <button type="button" data-action="full"><span data-en="Fullscreen" data-ja="全画面" data-he="מסך מלא">Fullscreen</span></button>
    </div>
  `;
  mount.appendChild(root);
  paintLabels(root);

  const stage = root.querySelector(".city-viewer-stage");
  const canvas = stage.querySelector("canvas");
  const statusEl = root.querySelector(".city-viewer-status");
  const pctEl = root.querySelector(".city-viewer-pct");
  const fillEl = root.querySelector(".city-viewer-bar-fill");
  const errorEl = root.querySelector(".city-viewer-error");
  const fullSpan = root.querySelector('[data-action="full"] span');
  const mobileQuery = window.matchMedia("(max-width: 900px)");

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf4f6f8);

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100000);
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !mobileQuery.matches,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setClearColor(0xf4f6f8, 1);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.7;
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0xffffff, 0xe7eef2, 0.35 * Math.PI);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff6ea, 0.9 * Math.PI);
  key.position.set(0.55, 1.45, 0.4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, 0.28 * Math.PI);
  fill.position.set(-0.9, 0.55, -0.35);
  scene.add(fill);
  // Used only by the Takanawa Gateway 2 export.
  const ambient = new THREE.AmbientLight(0xffffff, 0);
  scene.add(ambient);
  const defaultLights = {
    env: 0.7,
    hemi: hemi.intensity,
    key: key.intensity,
    fill: fill.intensity,
    ambient: 0,
  };
  // Both earlier Takanawa Gateway models use light surface colors. A softer rig
  // keeps them from turning white. Other models keep the original rig.
  const softLights = {
    env: 0.35,
    hemi: 0.22 * Math.PI,
    key: 0.5 * Math.PI,
    fill: 0.12 * Math.PI,
    ambient: 0,
  };
  // The Takanawa Gateway 2 export asks for ambient light plus one directional light.
  // The room reflection is off so its metal settings do not wash the colors out.
  // Toranomon Hills 2 uses the same light as Tokyo Station, so the ground stays white
  // and the building edges read as contours.
  const previewLights = {
    env: 0,
    hemi: 0,
    key: 1.15,
    fill: 0,
    ambient: 0.62,
  };

  function applyLightRig(url) {
    let path = "";
    try {
      path = decodeURIComponent(new URL(url, document.baseURI).pathname);
    } catch (e) {
      path = url;
    }
    const preview = path.endsWith("/Takanawa-Gateway-textured-v3.glb");
    const soft = /\/Takanawa-Gateway-city(?:-model)?\.glb(?:\?|$)/.test(url);
    const rig = preview ? previewLights : soft ? softLights : defaultLights;
    scene.environmentIntensity = rig.env;
    hemi.intensity = rig.hemi;
    key.intensity = rig.key;
    fill.intensity = rig.fill;
    ambient.intensity = rig.ambient;
  }

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.screenSpacePanning = true;
  controls.zoomToCursor = true;
  controls.zoomSpeed = 1.15;
  controls.panSpeed = 1.35;
  controls.rotateSpeed = 0.65;
  // Drag moves the model. Right-drag (or a two-finger twist) turns it.
  controls.mouseButtons = {
    LEFT: THREE.MOUSE.PAN,
    MIDDLE: THREE.MOUSE.DOLLY,
    RIGHT: THREE.MOUSE.ROTATE,
  };
  controls.touches = {
    ONE: THREE.TOUCH.PAN,
    TWO: THREE.TOUCH.DOLLY_ROTATE,
  };

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let modelRoot = null;
  let home = null;
  let currentUrl = "";
  let loadToken = 0;
  let active = false;
  let visible = false;
  let frame = 0;
  let onSelect = null;
  let pointerDown = null;
  let needsFit = false;
  let panLimits = null;
  let modelReady = false;
  let suppressViewEvents = 0;
  let viewTween = null;
  const viewListeners = [];
  const readyListeners = [];
  let selfLocation = null;
  let calibrationOverlay = null;

  const compass = createForumetroCompass({
    THREE, stage, camera, controls, requestRender: kick,
    northDegrees: null
  });

  // Touch guide demo: a temporary camera move around the pose the visitor had
  // when it started. Only camera.position moves (target, north, calibration and
  // the model stay as they are), it is never reported to Live View, and it
  // ends either by easing back to that pose or, when the visitor touches the
  // model, by simply stopping where it is.
  let demo = null;
  const DEMO_ZOOM = 0.24;
  const DEMO_TURN = 0.38;
  const demoOffset = new THREE.Vector3();
  const upAxis = new THREE.Vector3(0, 1, 0);

  // Set once the visitor touches the model while the guide is open: the hand
  // keeps playing until Got it, but the camera is theirs from then on.
  let demoYielded = false;

  function demoFrame(step, value) {
    if (!modelRoot || demoYielded) return;
    if (!demo) {
      demo = { position: camera.position.clone(), target: controls.target.clone() };
    }
    demoOffset.copy(demo.position).sub(demo.target);
    if (step === 0) {
      const length = demoOffset.length();
      const next = THREE.MathUtils.clamp(length * (1 - DEMO_ZOOM * value), controls.minDistance, controls.maxDistance);
      demoOffset.setLength(next);
    } else {
      // The fingers turn clockwise, so the camera orbits the other way round the
      // target and the city on screen turns clockwise with them.
      demoOffset.applyAxisAngle(upAxis, DEMO_TURN * value);
    }
    camera.position.copy(demo.target).add(demoOffset);
    controls.target.copy(demo.target);
    camera.lookAt(controls.target);
    kick();
  }

  function endDemo(restore) {
    if (!demo) return;
    const pose = demo;
    demo = null;
    if (!restore) {
      controls.update();
      kick();
      return;
    }
    suppressViewEvents = 1;
    viewTween = {
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPos: pose.position,
      toTarget: pose.target,
      fromFov: camera.fov,
      toFov: camera.fov,
      start: performance.now(),
      duration: 450,
    };
    kick();
  }

  const onboarding = createModelOnboarding({
    stage,
    guideBase: new URL("../images/", import.meta.url),
    onDemoFrame: demoFrame,
    onDemoEnd: () => {
      endDemo(!demoYielded);
      demoYielded = false;
    },
  });

  // First real touch, click or wheel on the model: stop the demo before the
  // controls see the event, so the gesture starts from where the camera is.
  function yieldDemo() {
    if (!onboarding.isOpen()) return;
    demoYielded = true;
    endDemo(false);
  }
  canvas.addEventListener("pointerdown", yieldDemo, { capture: true });
  canvas.addEventListener("wheel", yieldDemo, { capture: true, passive: true });

  selfLocation = createSelfLocation({
    THREE,
    scene,
    camera,
    stage,
    statusEl: root.querySelector(".city-viewer-geo"),
    distanceEl: root.querySelector(".city-viewer-distance"),
    arrowEl: root.querySelector(".city-viewer-edge-arrow"),
    allowBtn: root.querySelector(".city-viewer-allow"),
    requestRender: kick,
    getModelRoot: () => modelRoot,
    boundsOf,
  });

  function clampPan() {
    if (!panLimits) return;
    const before = controls.target.clone();
    controls.target.clamp(panLimits.min, panLimits.max);
    const shift = controls.target.clone().sub(before);
    if (shift.lengthSq() > 0) camera.position.add(shift);
  }

  function shouldDraw() {
    return active && visible && !document.hidden && modelRoot;
  }

  function kick() {
    if (frame || !shouldDraw()) return;
    const loop = () => {
      if (!shouldDraw()) {
        frame = 0;
        return;
      }
      frame = window.requestAnimationFrame(loop);
      if (viewTween) stepTween();
      else if (!demo) controls.update();
      clampPan();
      compass.update();
      if (selfLocation) selfLocation.tick();
      renderer.render(scene, camera);
    };
    frame = window.requestAnimationFrame(loop);
  }

  function resize() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    const cap = mobileQuery.matches ? 1.25 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (needsFit && modelRoot) {
      needsFit = false;
      frameModel(modelRoot);
      modelReady = true;
      notifyReady();
      return;
    }
    kick();
  }

  function boundsOf(object) {
    const box = new THREE.Box3();
    object.updateMatrixWorld(true);
    object.traverse((child) => {
      if (!child.geometry) return;
      if (child.isInstancedMesh) child.computeBoundingBox();
      if (!child.geometry.boundingBox) child.geometry.computeBoundingBox();
      const piece = child.isInstancedMesh && child.boundingBox
        ? child.boundingBox.clone()
        : child.geometry.boundingBox.clone();
      piece.applyMatrix4(child.matrixWorld);
      box.union(piece);
    });
    return box;
  }

  function frameModel(object) {
    const box = boundsOf(object);
    if (box.isEmpty()) return;
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const radius = Math.max(size.x, size.y, size.z) * 0.5 || 1;
    const stageWidth = stage.clientWidth || 1;
    const stageHeight = stage.clientHeight || 1;
    camera.aspect = stageWidth / stageHeight;
    const vFov = (camera.fov * Math.PI) / 180;
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
    const distance = Math.max(radius / Math.sin(vFov / 2), radius / Math.sin(hFov / 2)) * 1.08;
    const direction = new THREE.Vector3(1, 0.85, 1).normalize();
    camera.near = Math.max(distance / 200, 0.01);
    camera.far = Math.max(distance * 20, 1000);
    camera.position.copy(center).addScaledVector(direction, distance);
    camera.lookAt(center);
    camera.updateProjectionMatrix();
    controls.target.copy(center);
    controls.minDistance = distance * 0.035;
    controls.maxDistance = distance * 4;
    panLimits = box.clone().expandByScalar(Math.max(size.x, size.y, size.z) * 0.08);
    controls.update();
    home = {
      position: camera.position.clone(),
      target: center.clone(),
      near: camera.near,
      far: camera.far,
    };
    kick();
  }

  function resetView() {
    if (!home) return;
    camera.position.copy(home.position);
    camera.near = home.near;
    camera.far = home.far;
    camera.updateProjectionMatrix();
    controls.target.copy(home.target);
    controls.update();
    kick();
  }

  function zoomBy(factor) {
    const offset = camera.position.clone().sub(controls.target);
    const next = THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance);
    offset.setLength(next);
    camera.position.copy(controls.target).add(offset);
    controls.update();
    kick();
  }

  function showProgress(percent) {
    errorEl.hidden = true;
    statusEl.hidden = false;
    const known = typeof percent === "number" && percent >= 0;
    fillEl.style.width = known ? `${percent}%` : "35%";
    pctEl.textContent = known ? ` ${percent}%` : "";
    paintLabels(statusEl);
  }

  function hideStatus() {
    statusEl.hidden = true;
  }

  function showError() {
    statusEl.hidden = true;
    errorEl.hidden = false;
    paintLabels(errorEl);
  }

  function clearModel() {
    if (selfLocation) selfLocation.dropMarker();
    if (!modelRoot) return;
    scene.remove(modelRoot);
    modelRoot.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (!obj.material) return;
      const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
      materials.forEach((material) => {
        Object.keys(material).forEach((key) => {
          const value = material[key];
          if (value && value.isTexture) value.dispose();
        });
        material.dispose();
      });
    });
    modelRoot = null;
    home = null;
    panLimits = null;
  }

  function load(url) {
    if (url === currentUrl && modelRoot) {
      modelReady = true;
      kick();
      notifyReady();
      return;
    }
    // Drop any previous visitor marker before the mesh changes.
    applyLightRig(url);
    selfLocation.bindModel(modelKeyForUrl(url), northForUrl(url));
    modelReady = false;
    // A new model gets its own framing: drop the demo pose without easing back.
    endDemo(false);
    onboarding.setReady(false);
    currentUrl = url;
    compass.setNorthDegrees(northForUrl(url));
    const token = ++loadToken;
    showProgress(null);
    loader.load(
      url,
      (gltf) => {
        if (token !== loadToken) return;
        clearModel();
        modelRoot = gltf.scene;
        scene.add(modelRoot);
        hideStatus();
        needsFit = true;
        resize();
        selfLocation.reapply();
      },
      (event) => {
        if (token !== loadToken) return;
        if (event.total) showProgress(Math.min(100, Math.round((event.loaded / event.total) * 100)));
        else showProgress(null);
      },
      () => {
        if (token !== loadToken) return;
        currentUrl = "";
        selfLocation.noteFailed();
        showError();
      }
    );
  }

  function setActive(next) {
    const on = Boolean(next);
    if (active === on) {
      if (on) {
        resize();
        kick();
      }
      return;
    }
    active = on;
    onboarding.setActive(on);
    if (!active) {
      selfLocation.deactivate();
      return;
    }
    selfLocation.resumeIdle();
    resize();
    kick();
  }

  function setOnSelect(handler) {
    onSelect = typeof handler === "function" ? handler : null;
  }

  let pseudoFullscreen = false;

  function nativeFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function isFullscreen() {
    return pseudoFullscreen || nativeFullscreenElement() === root;
  }

  function resizeSoon() {
    resize();
    window.requestAnimationFrame(() => {
      resize();
      window.requestAnimationFrame(resize);
    });
    window.setTimeout(resize, 280);
  }

  function tellParentFullscreen(on) {
    if (window.parent === window) return;
    window.parent.postMessage({ type: "forumetro:model-fullscreen", on: Boolean(on) }, "*");
  }

  function paintFullscreen(on) {
    if (on) {
      fullSpan.dataset.en = "Exit Full Screen";
      fullSpan.dataset.ja = "全画面を終了";
      fullSpan.dataset.he = "יציאה ממסך מלא";
    } else {
      fullSpan.dataset.en = "Fullscreen";
      fullSpan.dataset.ja = "全画面";
      fullSpan.dataset.he = "מסך מלא";
    }
    fullSpan.textContent = textFor(fullSpan);
  }

  function enterPseudoFullscreen() {
    if (pseudoFullscreen) return;
    pseudoFullscreen = true;
    root.classList.add("is-pseudo-fullscreen");
    document.documentElement.classList.add("city-viewer-fs");
    paintFullscreen(true);
    tellParentFullscreen(true);
    resizeSoon();
    kick();
  }

  function leavePseudoFullscreen() {
    if (!pseudoFullscreen) return;
    pseudoFullscreen = false;
    root.classList.remove("is-pseudo-fullscreen");
    document.documentElement.classList.remove("city-viewer-fs");
    if (nativeFullscreenElement() !== root) {
      paintFullscreen(false);
      tellParentFullscreen(false);
    }
    resizeSoon();
    kick();
  }

  function requestNativeFullscreen() {
    const ask = root.requestFullscreen || root.webkitRequestFullscreen;
    if (typeof ask !== "function") return Promise.reject(new Error("unsupported"));
    try {
      const result = ask.call(root);
      if (result && typeof result.then === "function") return result;
      return Promise.resolve();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  function exitNativeFullscreen() {
    const close = document.exitFullscreen || document.webkitExitFullscreen;
    if (typeof close !== "function" || !nativeFullscreenElement()) return Promise.resolve();
    try {
      const result = close.call(document);
      if (result && typeof result.then === "function") return result;
      return Promise.resolve();
    } catch (error) {
      return Promise.reject(error);
    }
  }

  function enterFullscreen() {
    if (isFullscreen()) return;
    requestNativeFullscreen().then(() => {
      window.setTimeout(() => {
        if (nativeFullscreenElement() === root || pseudoFullscreen) return;
        enterPseudoFullscreen();
      }, 350);
    }).catch(() => {
      enterPseudoFullscreen();
    });
  }

  function leaveFullscreen() {
    if (nativeFullscreenElement() === root) exitNativeFullscreen().catch(() => {});
    leavePseudoFullscreen();
  }

  function onFullscreenChange() {
    const native = nativeFullscreenElement() === root;
    if (native) {
      if (pseudoFullscreen) {
        pseudoFullscreen = false;
        root.classList.remove("is-pseudo-fullscreen");
        document.documentElement.classList.remove("city-viewer-fs");
        tellParentFullscreen(false);
      }
      paintFullscreen(true);
    } else if (!pseudoFullscreen) {
      paintFullscreen(false);
      tellParentFullscreen(false);
    }
    resizeSoon();
    kick();
  }

  function readView() {
    return {
      position: [camera.position.x, camera.position.y, camera.position.z],
      target: [controls.target.x, controls.target.y, controls.target.z],
      fov: camera.fov,
      url: currentUrl,
    };
  }

  function finiteTriple(value) {
    return Array.isArray(value)
      && value.length === 3
      && value.every((n) => typeof n === "number" && Number.isFinite(n) && Math.abs(n) < 1e7);
  }

  function stepTween() {
    if (!viewTween) return;
    const t = viewTween.duration <= 0
      ? 1
      : Math.min(1, (performance.now() - viewTween.start) / viewTween.duration);
    const eased = t * t * (3 - 2 * t);
    camera.position.lerpVectors(viewTween.fromPos, viewTween.toPos, eased);
    controls.target.lerpVectors(viewTween.fromTarget, viewTween.toTarget, eased);
    camera.fov = viewTween.fromFov + (viewTween.toFov - viewTween.fromFov) * eased;
    camera.updateProjectionMatrix();
    if (t < 1) return;
    controls.update();
    viewTween = null;
    suppressViewEvents = 0;
  }

  function emitView(settled) {
    if (suppressViewEvents || demo || !viewListeners.length) return;
    const state = readView();
    viewListeners.forEach((fn) => fn(state, settled));
  }

  function notifyReady() {
    const url = currentUrl;
    onboarding.setReady(true);
    readyListeners.forEach((fn) => fn(url));
  }

  controls.addEventListener("change", () => emitView(false));
  controls.addEventListener("end", () => emitView(true));

  root.querySelector('[data-action="reset"]').addEventListener("click", () => { yieldDemo(); resetView(); });
  root.querySelector('[data-action="in"]').addEventListener("click", () => { yieldDemo(); zoomBy(0.8); });
  root.querySelector('[data-action="out"]').addEventListener("click", () => { yieldDemo(); zoomBy(1.25); });
  root.querySelector('[data-action="full"]').addEventListener("click", () => {
    if (isFullscreen()) leaveFullscreen();
    else enterFullscreen();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && pseudoFullscreen) {
      event.preventDefault();
      leavePseudoFullscreen();
    }
  });
  window.addEventListener("message", (event) => {
    if (!event.data || event.data.type !== "forumetro:exit-fullscreen") return;
    leaveFullscreen();
  });
  root.querySelector(".city-viewer-retry").addEventListener("click", () => {
    const retryUrl = root.dataset.src;
    if (retryUrl) load(retryUrl);
  });

  const wrappedLoad = (url) => {
    root.dataset.src = url;
    load(url);
  };

  stage.addEventListener("touchmove", (event) => event.preventDefault(), { passive: false });
  stage.addEventListener("selectstart", (event) => event.preventDefault());

  canvas.addEventListener("pointerdown", (event) => {
    pointerDown = { x: event.clientX, y: event.clientY };
    if (event.pointerType === "touch") event.preventDefault();
  });
  canvas.addEventListener("pointerup", (event) => {
    if (!pointerDown || !onSelect || !modelRoot) {
      pointerDown = null;
      return;
    }
    const dx = event.clientX - pointerDown.x;
    const dy = event.clientY - pointerDown.y;
    pointerDown = null;
    if (dx * dx + dy * dy > 16) return;
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObject(modelRoot, true);
    if (hits[0]) onSelect(hits[0]);
  });

  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  const seen = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    onboarding.setVisible(visible);
    kick();
  }, { threshold: 0.05 });
  seen.observe(root);
  document.addEventListener("visibilitychange", kick);
  document.addEventListener("fullscreenchange", onFullscreenChange);
  document.addEventListener("webkitfullscreenchange", onFullscreenChange);
  mobileQuery.addEventListener("change", resize);

  return {
    element: root,
    load: wrappedLoad,
    setActive,
    setLocationTab(open) {
      if (selfLocation && selfLocation.setTabOpen) selfLocation.setTabOpen(open);
      onboarding.setSectionOpen(open);
    },
    resize,
    refit() {
      needsFit = true;
      resize();
    },
    resetView,
    setOnSelect,
    setNorthDegrees: compass.setNorthDegrees,
    getViewState: readView,
    isModelReady(expectedKey) {
      if (!modelReady || !modelRoot) return false;
      if (!expectedKey) return true;
      const path = new URL(currentUrl, document.baseURI).pathname;
      return path.endsWith("/" + expectedKey);
    },
    setControlsEnabled(enabled) {
      controls.enabled = Boolean(enabled);
      onboarding.setControlsEnabled(enabled);
    },
    setViewState(state, options) {
      if (!state || !finiteTriple(state.position) || !finiteTriple(state.target)) return;
      if (typeof state.fov !== "number" || state.fov < 10 || state.fov > 120) return;
      const immediate = options && options.immediate;
      suppressViewEvents = 1;
      viewTween = {
        fromPos: camera.position.clone(),
        fromTarget: controls.target.clone(),
        toPos: new THREE.Vector3(state.position[0], state.position[1], state.position[2]),
        toTarget: new THREE.Vector3(state.target[0], state.target[1], state.target[2]),
        fromFov: camera.fov,
        toFov: state.fov,
        start: performance.now(),
        duration: immediate ? 0 : 300,
      };
      kick();
      if (immediate) stepTween();
    },
    onViewChange(handler) {
      if (typeof handler === "function") viewListeners.push(handler);
    },
    onModelReady(handler) {
      if (typeof handler === "function") readyListeners.push(handler);
    },
    getCalibrationContext() {
      return {
        key: modelKeyForUrl(currentUrl),
        northDegrees: northForUrl(currentUrl),
        ready: Boolean(modelReady && modelRoot),
      };
    },
    getFootprint() {
      if (!modelRoot) return null;
      const box = boundsOf(modelRoot);
      if (box.isEmpty()) return null;
      return { minX: box.min.x, maxX: box.max.x, minZ: box.min.z, maxZ: box.max.z };
    },
    calibrationOverlay() {
      if (!calibrationOverlay) {
        calibrationOverlay = new THREE.Group();
        calibrationOverlay.name = "calibration-overlay";
        calibrationOverlay.raycast = function () {};
        scene.add(calibrationOverlay);
      }
      return calibrationOverlay;
    },
    requestRender: kick,
    showGestureGuide: onboarding.open,
    hideGestureGuide: onboarding.close,
  };
}

window.ForumetroCityViewer = { create };
window.dispatchEvent(new Event("forumetro:viewer-ready"));
