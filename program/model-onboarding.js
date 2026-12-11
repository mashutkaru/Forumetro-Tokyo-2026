/* Gesture onboarding for the 3D model viewer.
   One instance per viewer stage. Preferences are global for the whole site:
   - sessionStorage forumetro_3d_onboarding_shown_v2: automatic onboarding already
     appeared in this browser tab session.
   - localStorage forumetro_3d_onboarding_dismissed_v2: the visitor chose
     "Don't show again". Automatic onboarding stays off; the help icon still works.
   The layer never takes pointer, wheel or touch input: only the help icon and the
   onboarding controls accept input, so the model can be practised on while the
   animation plays. */

// v2 keys: flags saved before Dec 2026 (often from testing) are ignored, so every
// visitor sees the guide again by default on their first model.
const SESSION_KEY = "forumetro_3d_onboarding_shown_v2";
const DISMISS_KEY = "forumetro_3d_onboarding_dismissed_v2";
const FADE_MS = 300;

const TEXT = {
  title: { en: "How to use the 3D model", he: "כיצד להשתמש במודל התלת־ממדי", ja: "3Dモデルの使い方" },
  gotIt: { en: "Got it", he: "הבנתי", ja: "わかりました" },
  dontShow: { en: "Don't show again", he: "אל תציג שוב", ja: "今後表示しない" },
  move: { en: "Move", he: "הזזה", ja: "移動" },
  rotate: { en: "Rotate", he: "סיבוב", ja: "回転" },
  zoom: { en: "Zoom in/out", he: "הגדלה והקטנה", ja: "拡大・縮小" },
  zoomStep: { en: "Zoom In/Out", he: "הגדלה והקטנה", ja: "拡大・縮小" },
  leftDrag: { en: "Left-click + drag", he: "לחיצה שמאלית וגרירה", ja: "左クリック＋ドラッグ" },
  rightDrag: { en: "Right-click + drag", he: "לחיצה ימנית וגרירה", ja: "右クリック＋ドラッグ" },
  wheel: { en: "Scroll wheel", he: "גלגלת העכבר", ja: "スクロールホイール" },
  pinch: { en: "Pinch with two fingers", he: "צביטה בשתי אצבעות", ja: "2本指でピンチ" },
  twoFingers: { en: "Two fingers", he: "שתי אצבעות", ja: "2本指" },
};

// Steps in the order the supplied animations present them.
const STEPS = {
  desktop: [
    ["move", "leftDrag"],
    ["rotate", "rightDrag"],
    ["zoom", "wheel"],
  ],
  mobile: [
    ["zoom", "pinch"],
    ["rotate", "twoFingers"],
  ],
};

const GUIDES = {
  desktop: { file: "3d-guide-desktop.gif", width: 362, height: 362 },
  // The touch animation has no labels of its own. Its 16 frames x 380 ms are two
  // steps of 8 frames, so the label above it changes every 3040 ms.
  mobile: {
    file: "3d-guide-mobile.gif?v=3",
    width: 315,
    height: 249,
    steps: ["zoomStep", "rotate"],
    stepMs: 3040,
    // The same 16 frames side by side, so a frame can be picked to match the
    // camera instead of letting the GIF run on its own clock.
    frames: "3d-guide-mobile-frames.png?v=1",
  },
};

// Synchronized touch demo: each step runs DEMO_STEP_MS. One eased value v
// (0 -> 1 -> 0) drives both the hand frame and the viewer camera, so the
// fingers and the city always move together.
const DEMO_STEP_MS = 6000;
// How far apart the fingers are (zoom) or how far the hand has turned (rotate)
// in each of the 8 frames of a step, read off the artwork. 1 = the peak frame.
const FRAME_CURVES = [
  [0, 0.2, 0.55, 0.9, 1, 0.6, 0.2, 0],
  [0, 0.25, 0.55, 0.85, 1, 0.7, 0.35, 0],
];
function demoValue(p) {
  return 0.5 - 0.5 * Math.cos(2 * Math.PI * p);
}
function frameFor(step, p, v) {
  const curve = FRAME_CURVES[step];
  const from = p < 0.5 ? 0 : 4;
  const to = p < 0.5 ? 4 : 7;
  let best = from;
  for (let i = from; i <= to; i++) {
    if (Math.abs(curve[i] - v) < Math.abs(curve[best] - v)) best = i;
  }
  return step * 8 + best;
}

function lang() {
  const value = document.documentElement.lang;
  return value === "he" || value === "ja" ? value : "en";
}

function t(key) {
  const entry = TEXT[key];
  return entry[lang()] || entry.en;
}

function storage(kind) {
  try {
    const store = window[kind];
    const probe = "__forumetro_probe__";
    store.setItem(probe, probe);
    store.removeItem(probe);
    return store;
  } catch (e) {
    return null;
  }
}

// Falls back to memory when storage is blocked (private mode, sandboxed iframe).
const memory = {};
function readFlag(kind, key) {
  const store = storage(kind);
  if (!store) return memory[kind + key] === "1";
  try {
    return store.getItem(key) === "1";
  } catch (e) {
    return memory[kind + key] === "1";
  }
}
function writeFlag(kind, key, on) {
  memory[kind + key] = on ? "1" : "";
  const store = storage(kind);
  if (!store) return;
  try {
    if (on) store.setItem(key, "1");
    else store.removeItem(key);
  } catch (e) {}
}

// Active input mechanism, shared by every viewer on the page. The most recent
// pointer wins, so a touchscreen laptop gets the guide for whatever it was last
// used with. Before any input, the primary pointer decides.
let lastPointer = "";
const inputListeners = new Set();
function noteInput(type) {
  const next = type === "touch" ? "mobile" : "desktop";
  if (next === lastPointer) return;
  lastPointer = next;
  inputListeners.forEach((fn) => fn());
}
document.addEventListener("pointerdown", (event) => noteInput(event.pointerType), { capture: true, passive: true });
document.addEventListener("pointermove", (event) => {
  if (event.pointerType === "mouse") noteInput("mouse");
}, { capture: true, passive: true });
document.addEventListener("touchstart", () => noteInput("touch"), { capture: true, passive: true });

function inputMode() {
  if (lastPointer) return lastPointer;
  const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  const noHover = window.matchMedia && window.matchMedia("(hover: none)").matches;
  return coarse || noHover ? "mobile" : "desktop";
}

const reducedMotionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
function reducedMotion() {
  return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
}

// One blob per animation, fetched once. Every opening gets a fresh object URL,
// so the browser decodes the GIF again and playback starts from frame one.
const blobs = {};
function loadBlob(url) {
  if (!blobs[url]) {
    blobs[url] = fetch(url)
      .then((response) => (response.ok ? response.blob() : null))
      .catch(() => null);
  }
  return blobs[url];
}

const HELP_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9.25" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9.4 9.3a2.7 2.7 0 0 1 5.2 1c0 1.8-2.6 2.3-2.6 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="17.3" r="1.1" fill="currentColor"/></svg>`;

let uid = 0;

export function createModelOnboarding({ stage, guideBase, onDemoFrame, onDemoEnd }) {
  const id = "model-guide-" + ++uid;
  const base = guideBase || new URL("../images/", import.meta.url);

  const help = document.createElement("button");
  help.type = "button";
  help.className = "model-guide-help";
  help.innerHTML = HELP_ICON;
  help.setAttribute("aria-controls", id);
  help.setAttribute("aria-expanded", "false");

  const layer = document.createElement("div");
  layer.className = "model-guide";
  layer.id = id;
  layer.hidden = true;
  layer.setAttribute("role", "group");
  layer.innerHTML = `
    <div class="model-guide-inner">
      <p class="model-guide-step" aria-hidden="true" hidden><span class="model-guide-step-num"></span><span class="model-guide-step-text"></span></p>
      <img class="model-guide-anim" alt="" decoding="async" draggable="false" />
      <div class="model-guide-hand" role="img" hidden></div>
      <ul class="model-guide-steps"></ul>
      <div class="model-guide-controls">
        <label class="model-guide-check">
          <input type="checkbox" />
          <span class="model-guide-check-text"></span>
        </label>
        <button type="button" class="model-guide-ok"></button>
      </div>
    </div>
  `;
  const img = layer.querySelector(".model-guide-anim");
  const hand = layer.querySelector(".model-guide-hand");
  const stepLabel = layer.querySelector(".model-guide-step");
  const stepNum = layer.querySelector(".model-guide-step-num");
  const stepText = layer.querySelector(".model-guide-step-text");
  const steps = layer.querySelector(".model-guide-steps");
  const check = layer.querySelector("input");
  const checkText = layer.querySelector(".model-guide-check-text");
  const ok = layer.querySelector(".model-guide-ok");

  stage.appendChild(layer);
  stage.appendChild(help);

  const state = {
    ready: false,
    active: false,
    visible: false,
    sectionOpen: false,
    controlsEnabled: true,
  };
  let open = false;
  let mode = "";
  let checkedAtOpen = false;
  let objectUrl = "";
  let playToken = 0;
  let fadeTimer = 0;
  let restarts = 0;
  let stepTimer = 0;
  let stepStart = 0;
  let stepIndex = 0;
  let demoFrame = 0;
  let demoStart = 0;
  let demoOn = false;

  function stopDemo() {
    window.cancelAnimationFrame(demoFrame);
    demoFrame = 0;
    hand.hidden = true;
    if (!demoOn) return;
    demoOn = false;
    if (onDemoEnd) onDemoEnd();
  }

  // Plays the two steps in a loop. Driven by requestAnimationFrame, so it also
  // pauses on its own while the tab is hidden.
  function startDemo(guide) {
    stopDemo();
    hand.style.backgroundImage = `url("${new URL(guide.frames, base).href}")`;
    hand.hidden = false;
    img.hidden = true;
    stepLabel.hidden = false;
    demoOn = true;
    demoStart = performance.now();
    const tick = (now) => {
      if (!demoOn) return;
      const elapsed = (now - demoStart) % (DEMO_STEP_MS * 2);
      const step = elapsed < DEMO_STEP_MS ? 0 : 1;
      const p = (elapsed - step * DEMO_STEP_MS) / DEMO_STEP_MS;
      const v = demoValue(p);
      const frame = frameFor(step, p, v);
      hand.style.backgroundPosition = `${(frame / 15) * 100}% 0`;
      if (step !== stepIndex || !stepNum.textContent) {
        stepIndex = step;
        paintStep();
      }
      if (onDemoFrame) onDemoFrame(step, v);
      demoFrame = window.requestAnimationFrame(tick);
    };
    stepIndex = 0;
    paintStep();
    demoFrame = window.requestAnimationFrame(tick);
  }

  function paintStep() {
    const guide = GUIDES[mode];
    if (!guide || !guide.steps) return;
    stepNum.textContent = stepIndex + 1 + ".";
    stepText.textContent = t(guide.steps[stepIndex]);
  }

  function stopSteps() {
    window.clearTimeout(stepTimer);
    stepTimer = 0;
    stepLabel.hidden = true;
  }

  // Runs from the moment the animation starts playing, and works out each step from
  // that start time, so the label stays in step with the loop instead of drifting.
  function startSteps(guide) {
    stopSteps();
    if (!guide.steps || reducedMotion()) return;
    stepStart = performance.now();
    const loopMs = guide.stepMs * guide.steps.length;
    const tick = () => {
      const elapsed = (performance.now() - stepStart) % loopMs;
      stepIndex = Math.floor(elapsed / guide.stepMs);
      paintStep();
      stepTimer = window.setTimeout(tick, guide.stepMs - (elapsed % guide.stepMs) + 15);
    };
    stepLabel.hidden = false;
    tick();
  }

  function paint() {
    const title = t("title");
    help.title = title;
    help.setAttribute("aria-label", title);
    layer.setAttribute("aria-label", title);
    checkText.textContent = t("dontShow");
    if (!stepLabel.hidden) paintStep();
    ok.textContent = t("gotIt");
    const list = STEPS[mode || inputMode()];
    steps.innerHTML = "";
    list.forEach(([action, gesture]) => {
      const item = document.createElement("li");
      const name = document.createElement("strong");
      name.textContent = t(action);
      const how = document.createElement("span");
      how.textContent = t(gesture);
      item.append(name, how);
      steps.appendChild(item);
    });
    hand.setAttribute("aria-label", list.map(([action, gesture]) => `${t(action)}: ${t(gesture)}`).join(". "));
    img.alt = list.map(([action, gesture]) => `${t(action)}: ${t(gesture)}`).join(". ");
    // The animations carry English labels, so other languages get a localized list
    // beside the desktop animation. The mobile animation stands alone. With reduced
    // motion the list replaces the animation everywhere.
    const showSteps = reducedMotion() || (lang() !== "en" && (mode || inputMode()) !== "mobile");
    layer.classList.toggle("has-steps", showSteps);
    layer.classList.toggle("is-static", reducedMotion());
  }

  function releaseImage() {
    playToken++;
    stopSteps();
    stopDemo();
    img.hidden = false;
    img.onload = null;
    img.removeAttribute("src");
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
      objectUrl = "";
    }
  }

  function play() {
    releaseImage();
    const guide = GUIDES[mode];
    layer.dataset.mode = mode;
    img.width = guide.width;
    img.height = guide.height;
    layer.style.setProperty("--guide-ratio", `${guide.width} / ${guide.height}`);
    layer.style.setProperty("--guide-aspect", String(guide.width / guide.height));
    if (reducedMotion()) return;
    if (guide.frames && onDemoFrame) {
      startDemo(guide);
      return;
    }
    const url = new URL(guide.file, base).href;
    const token = playToken;
    loadBlob(url).then((blob) => {
      if (token !== playToken || !open) return;
      if (blob) {
        objectUrl = URL.createObjectURL(blob);
        img.onload = () => startSteps(guide);
        img.src = objectUrl;
      } else {
        img.onload = () => startSteps(guide);
        img.src = url + (url.includes("?") ? "&" : "?") + "r=" + ++restarts;
      }
    });
  }

  function show(manual) {
    window.clearTimeout(fadeTimer);
    mode = inputMode();
    checkedAtOpen = readFlag("localStorage", DISMISS_KEY);
    check.checked = checkedAtOpen;
    paint();
    play();
    open = true;
    layer.hidden = false;
    help.setAttribute("aria-expanded", "true");
    // Force a style flush so the fade runs from zero.
    void layer.offsetWidth;
    layer.classList.add("is-open");
    if (manual) ok.focus({ preventScroll: true });
  }

  function hide() {
    if (!open) return;
    open = false;
    help.setAttribute("aria-expanded", "false");
    const hadFocus = layer.contains(document.activeElement);
    layer.classList.remove("is-open");
    window.clearTimeout(fadeTimer);
    fadeTimer = window.setTimeout(() => {
      if (open) return;
      layer.hidden = true;
      releaseImage();
    }, reducedMotion() ? 0 : FADE_MS);
    if (hadFocus) help.focus({ preventScroll: true });
  }

  function confirm() {
    writeFlag("sessionStorage", SESSION_KEY, true);
    if (check.checked) writeFlag("localStorage", DISMISS_KEY, true);
    // Only an explicit untick clears the saved choice. Reopening alone never does.
    else if (checkedAtOpen) writeFlag("localStorage", DISMISS_KEY, false);
    hide();
  }

  function viewerOpen() {
    return state.active && state.visible && !document.hidden;
  }

  function evaluate() {
    if (open && (!viewerOpen() || !state.ready)) {
      hide();
      return;
    }
    if (open) return;
    if (!state.ready || !viewerOpen() || !state.sectionOpen || !state.controlsEnabled) return;
    if (readFlag("sessionStorage", SESSION_KEY) || readFlag("localStorage", DISMISS_KEY)) return;
    writeFlag("sessionStorage", SESSION_KEY, true);
    show(false);
  }

  help.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!state.ready) return;
    if (open) hide();
    else show(true);
  });
  help.addEventListener("pointerdown", (event) => event.stopPropagation());
  ok.addEventListener("click", confirm);
  layer.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    confirm();
  });
  // The controls must not start a pan or rotate when pressed.
  layer.querySelector(".model-guide-controls").addEventListener("pointerdown", (event) => event.stopPropagation());

  inputListeners.add(() => {
    if (!open) {
      paint();
      return;
    }
    const next = inputMode();
    if (next === mode) return;
    mode = next;
    paint();
    play();
  });

  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  if (reducedMotionQuery && reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener("change", () => {
      paint();
      if (open) play();
    });
  }
  document.addEventListener("visibilitychange", evaluate);

  function setter(key) {
    return (value) => {
      const next = Boolean(value);
      if (state[key] === next) return;
      state[key] = next;
      help.disabled = !state.ready;
      evaluate();
    };
  }

  help.disabled = true;
  paint();

  return {
    setReady: setter("ready"),
    setActive: setter("active"),
    setVisible: setter("visible"),
    setSectionOpen: setter("sectionOpen"),
    setControlsEnabled: setter("controlsEnabled"),
    open: () => state.ready && !open && show(true),
    close: hide,
    isOpen: () => open,
    isDemoRunning: () => demoOn,
    // The visitor touched the model: stop moving the camera at once, where it
    // is, and put the guide away so their gesture is theirs alone.
    yield() {
      if (!open) return;
      if (demoOn) {
        demoOn = false;
        window.cancelAnimationFrame(demoFrame);
        demoFrame = 0;
      }
      writeFlag("sessionStorage", SESSION_KEY, true);
      hide();
    },
  };
}
