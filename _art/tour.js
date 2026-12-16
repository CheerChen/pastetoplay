import * as T from "three";
import {
  group,
  headset,
  landscape,
  projection,
  theater,
  history,
} from "./art.js";

const stage = document.querySelector(".stage");
const ui = document.querySelector(".tour-ui");
const poster = stage.querySelector("img");
const canvas = document.createElement("canvas");
const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
if (gl) start();

function start() {
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(25, 1.6, 0.1, 40);
  camera.position.z = 10.5;
  scene.add(new T.HemisphereLight(0xfffaff, 0xb7a2e8, 1.46));
  const key = new T.DirectionalLight(0xfff9ef, 2.05);
  key.position.set(-3, 5, 4);
  const rim = new T.DirectionalLight(0xffddff, 2.5);
  rim.position.set(3, 2, -4);
  scene.add(key, rim);
  const view = landscape();
  const shots = [headset, projection, theater, history].map((build) => {
    const root = group(scene);
    root.visible = false;
    return { root, animate: build(root, view) };
  });
  const captions = [
    "Copy a video link, then paste it on Quest.",
    "Flat, VR180 or 360° — detected from the video.",
    "Watch on a curved screen in theater mode.",
    "Pick up where you left off.",
  ];
  const buttons = [...ui.querySelectorAll("button")];
  const toggle = buttons.pop();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const duration = 5.4;
  let playing = !reduced.matches,
    visible = false,
    frame,
    last,
    index = 0,
    elapsed = 0;
  function select(i) {
    index = i;
    buttons.forEach((button, n) =>
      button.setAttribute("aria-pressed", n === i),
    );
    shots.forEach(({ root }, n) => (root.visible = n === index));
    ui.querySelector(".caption").textContent = captions[i];
  }
  function draw() {
    const { root, animate } = shots[index];
    animate(elapsed);
    root.position.y = 0.055 * Math.sin(elapsed * 1.55);
    const edge = Math.min(elapsed, duration - elapsed);
    const fade = playing ? Math.max(0, 1 - edge / 0.36) ** 2 : 0;
    root.scale.setScalar(1 - 0.14 * fade);
    canvas.style.opacity = 1 - fade;
    if (index === 1) {
      const label = elapsed < 1.45 ? "Flat" : elapsed < 3.25 ? "VR180" : "360°";
      const caption = ui.querySelector(".caption");
      const text = `${label} · Detected from the video frames.`;
      if (caption.textContent !== text) caption.textContent = text;
    }
    renderer.render(scene, camera);
  }
  function tick(now) {
    if (last && now - last < 30) {
      frame = requestAnimationFrame(tick);
      return;
    }
    if (last) elapsed += Math.min(0.1, (now - last) / 1000);
    last = now;
    if (elapsed >= duration) {
      elapsed -= duration;
      select((index + 1) % shots.length);
    }
    draw();
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    toggle.classList.toggle("paused", !playing);
    toggle.setAttribute(
      "aria-label",
      playing ? "Pause animation" : "Play animation",
    );
    if (!visible || document.hidden || gl.isContextLost()) return;
    draw();
    if (playing) frame = requestAnimationFrame(tick);
  }
  buttons.forEach(
    (button, i) =>
      (button.onclick = () => {
        select(i);
        elapsed = i === 1 && !playing ? 2.35 : 0.45;
        sync();
      }),
  );
  toggle.onclick = () => {
    playing = !playing;
    sync();
  };
  reduced.onchange = () => {
    playing = !reduced.matches;
    sync();
  };
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(stage);
  new ResizeObserver(() => {
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    sync();
  }).observe(stage);
  canvas.addEventListener("webglcontextlost", () => {
    poster.hidden = false;
    ui.hidden = canvas.hidden = true;
    sync();
  });
  canvas.addEventListener("webglcontextrestored", () => {
    poster.hidden = true;
    ui.hidden = canvas.hidden = false;
    sync();
  });
  elapsed = 0.45;
  select(0);
  renderer.setSize(stage.clientWidth, stage.clientHeight, false);
  draw();
  canvas.setAttribute("aria-hidden", "true");
  stage.append(canvas);
  poster.hidden = true;
  ui.hidden = false;
}
