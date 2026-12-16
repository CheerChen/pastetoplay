import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
function mesh(parent, shape, material, x, y, z) {
  const m = new T.Mesh(
    shape,
    material.isMaterial
      ? material
      : new T.MeshStandardMaterial({ color: material }),
  );
  parent.add(m);
  m.position.set(x, y, z);
  return m;
}
function box(parent, size, radius, color, ...pos) {
  return mesh(
    parent,
    new RoundedBoxGeometry(...size, 5, radius),
    color,
    ...pos,
  );
}
function paint(w, h, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext("2d"));
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.MeshBasicMaterial({
    map,
    transparent: true,
    side: T.DoubleSide,
  });
}
function panel(parent, w, h, material, ...pos) {
  return mesh(parent, new T.PlaneGeometry(w, h), material, ...pos);
}
const porcelain = 0xeae6f5,
  ink = 0x242037,
  violet = 0x8353df;
export function headset(root) {
  const shell = group(root, 0, 0.24, 0);
  shell.rotation.set(0.39, -0.49, -0.12);
  const band = mesh(
    shell,
    new T.TorusGeometry(1.47, 0.115, 24, 96),
    0xcac4e2,
    0,
    0,
    -1.48,
  );
  band.rotation.x = Math.PI / 2;
  band.scale.set(1.14, 0.94, 2.1);
  const strap = new T.CatmullRomCurve3([
    new T.Vector3(0, 0.52, -0.35),
    new T.Vector3(0, 0.92, -1.18),
    new T.Vector3(0, 0.79, -2.17),
    new T.Vector3(0, 0, -2.85),
  ]);
  const arch = mesh(
    shell,
    new T.TubeGeometry(strap, 40, 0.085, 20, false),
    porcelain,
    0,
    0,
    0,
  );
  arch.scale.x = 3.3;
  box(shell, [3.35, 1.48, 1.04], 0.48, ink, 0, 0, -0.48);
  box(shell, [3.63, 1.71, 1.12], 0.49, porcelain, 0, 0, 0.06);
  box(shell, [3.49, 1.57, 0.86], 0.42, 0xcac2e5, 0, 0, 0.24);
  box(shell, [3.47, 1.55, 0.86], 0.42, 0xf9f7ff, 0, 0, 0.27);
  for (const s of [-1, 1]) {
    box(shell, [0.28, 0.52, 1.44], 0.13, porcelain, 1.72 * s, 0.04, -0.66);
    box(shell, [0.04, 0.13, 0.39], 0.02, 0x524964, 1.864 * s, 0.04, -0.65);
  }
  for (const i of [-1, 0, 1]) {
    const lens = group(shell, i * 1.08, 0, 0.69);
    lens.rotation.z = -i * 0.095;
    box(lens, [0.37, 0.94, 0.17], 0.085, 0xaaa2be, 0, 0, -0.069);
    box(lens, [0.32, 0.89, 0.17], 0.085, 0x151125, 0, 0, -0.048);
    for (const y of [-0.23, 0.23]) {
      mesh(
        lens,
        new T.TorusGeometry(0.094, 0.014, 12, 32),
        0x635684,
        0,
        y,
        0.04,
      );
      const glass = mesh(
        lens,
        new T.SphereGeometry(0.085, 32, 16),
        0x281c55,
        0,
        y,
        0.043,
      );
      glass.scale.z = 0.34;
      mesh(lens, new T.SphereGeometry(0.02), 0xe4d8ff, -0.025, y + 0.035, 0.07);
    }
  }
  const card = group(root, 0.45, -0.95, 1.65);
  card.rotation.set(-0.09, 0.18, 0.085);
  box(card, [3.38, 0.75, 0.16], 0.08, 0xe3daf9, 0, 0, 0);
  panel(
    card,
    3.36,
    0.74,
    paint(1008, 222, (c) => {
      c.fillStyle = "#fff";
      c.beginPath();
      c.roundRect(0, 0, 1008, 222, 24);
      c.fill();
      c.save();
      c.translate(114, 111);
      c.rotate(-0.8);
      c.strokeStyle = "#8e5fde";
      c.lineWidth = 15;
      for (const x of [-33, 33]) {
        c.beginPath();
        c.roundRect(x - 43, -25, 86, 50, 25);
        c.stroke();
      }
      c.restore();
      c.fillStyle = "#393048";
      c.font = "500 57px system-ui";
      c.fillText("… / sunset.mp4", 218, 130);
      c.fillStyle = "#ffbf69";
      c.beginPath();
      c.arc(894, 111, 78, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#432944";
      c.beginPath();
      c.moveTo(875, 75);
      c.lineTo(875, 147);
      c.lineTo(932, 111);
      c.fill();
    }),
    0,
    0,
    0.083,
  );
  return (t) => {
    shell.rotation.y = -0.49 + 0.14 * Math.sin(t * 1.35);
    card.position.y = -0.95 + 0.07 * Math.sin(t * 2);
  };
}

// A repeatable sunset panorama, shared by the projection, cinema and history.
export function landscape(hue = 0) {
  return paint(1536, 768, (c) => {
    let seed = 127 + hue;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const sky = c.createLinearGradient(0, 0, 0, 768);
    const colors = [
      ["#4433a2", "#b588e7", "#ffad91", "#ffe398", "#d986aa", "#462379"],
      ["#112658", "#367ca3", "#74d5cc", "#ffe9bc", "#469abc", "#202752"],
      ["#7a324f", "#ec7072", "#ffaa62", "#ffeead", "#cc5978", "#632758"],
    ][hue];
    colors.forEach((color, i) =>
      sky.addColorStop([0, 0.31, 0.48, 0.59, 0.76, 1][i], color),
    );
    c.fillStyle = sky;
    c.fillRect(0, 0, 1536, 768);
    for (let i = 0; i < 120; i++) {
      c.fillStyle = "#ffffffaa";
      c.fillRect(rand() * 1536, rand() * 275, 2, 2);
    }
    c.fillStyle = "#fff4c5";
    c.beginPath();
    c.arc(867, 328, 91, 0, Math.PI * 2);
    c.fill();
    for (let i = 0; i < 95; i++) {
      c.fillStyle = "#fff5c777";
      c.fillRect(
        867 + (rand() - 0.5) * 100,
        452 + rand() * 280,
        rand() * 95,
        2 + rand() * 4,
      );
    }
    for (let n = 0; n < 5; n++) {
      c.fillStyle = [
        ["#c879a1", "#9958a2", "#613890", "#392166", "#201844"],
        ["#519da3", "#367498", "#274978", "#183654", "#112037"],
        ["#d86662", "#b74851", "#873651", "#582448", "#341935"],
      ][hue][n];
      for (const side of [-1, 1]) {
        const base = 455 + n * n * 20;
        c.beginPath();
        c.moveTo(768 + side * 800, base);
        for (let i = 0; i <= 100; i++) {
          const d = 1 - i / 100;
          const x = 800 + side * (d * 800 + (1 - d) * (n * 74 + 38));
          const y =
            base -
            d *
              (138 +
                64 * Math.sin(d * 12 + n + side) +
                31 * Math.cos(d * 37 + side) +
                rand() * 17 +
                20 * n);
          c.lineTo(x, y);
          if (n >= 3 && d > 0.28) {
            const height = d * rand() * 92;
            c.lineTo(x - side * 3, y - height);
            c.lineTo(x - side * 6, y);
          }
        }
        c.fill();
      }
    }
  });
}

export function projection(root, view) {
  const fabric = view.clone();
  fabric.transparent = false;
  const screen = mesh(root, new T.PlaneGeometry(1, 1, 96, 48), fabric, 0, 0, 0);
  const grid = new T.LineBasicMaterial({
    color: 0xffeee0,
    transparent: true,
    opacity: 0,
  });
  const lines = [];
  for (let j = 0; j <= 48; j += 6)
    for (let i = 0; i < 96; i++) lines.push(j * 97 + i, j * 97 + i + 1);
  for (let i = 0; i <= 96; i += 6)
    for (let j = 0; j < 48; j++) lines.push(j * 97 + i, j * 97 + i + 97);
  const wire = new T.BufferGeometry();
  wire.setAttribute("position", screen.geometry.attributes.position);
  wire.setIndex(lines);
  const overlay = new T.LineSegments(wire, grid);
  overlay.frustumCulled = false;
  overlay.scale.setScalar(1.004);
  screen.add(overlay);
  const { position, uv } = screen.geometry.attributes;
  const flatUV = uv.clone();
  screen.frustumCulled = false;
  return (t) => {
    // Interpolate from a film frame through a hemisphere to a closed sphere.
    const phase = Math.min(2, Math.max(0, (t - 0.55) / 1.8));
    const u = phase % 1;
    const bend = (Math.floor(phase) + u * u * (3 - 2 * u)) / 2;
    const round = Math.min(1, bend * 2);
    for (let i = 0; i < position.count; i++) {
      const a = flatUV.getX(i) - 0.5,
        b = flatUV.getY(i) - 0.5;
      // Keep the sun circular as the horizontal field of view grows.
      uv.setX(
        i,
        0.5 +
          a -
          (0.5 * round * (2 - 2 * bend) * Math.sin(a * 2 * Math.PI)) /
            (2 * Math.PI),
      );
      const lon = a * Math.PI * (1 + Math.max(0, bend * 2 - 1)),
        lat = b * Math.PI;
      const r = 1.59 * Math.cos(lat);
      position.setXYZ(
        i,
        4.85 * a * (1 - round) + round * r * Math.sin(lon),
        2.72 * b * (1 - round) + round * 1.59 * Math.sin(lat),
        round * (r * Math.cos(lon) - 0.5 * (1 - bend)),
      );
    }
    uv.needsUpdate = true;
    position.needsUpdate = true;
    grid.opacity = 0.32 * round;
    screen.rotation.y = -0.24 - 0.5 * round + 0.86 * Math.max(0, phase - 1);
    screen.rotation.x = 0.14;
  };
}
export function theater(root, view) {
  const screen = mesh(
    root,
    new T.CylinderGeometry(3.45, 3.45, 2.52, 80, 1, true, Math.PI - 0.79, 1.58),
    view,
    0,
    0.38,
    2.12,
  );
  screen.scale.x = -1;
  for (let i = -2; i <= 2; i++) {
    const seat = group(root, i * 0.85, -1.24, 0.85 - 0.09 * i * i);
    seat.rotation.y = i * 0.15;
    box(seat, [0.8, 0.8, 0.36], 0.17, 0x5c408f, 0, 0, 0);
    box(seat, [0.68, 0.26, 0.35], 0.12, 0x8964bb, 0, 0.24, 0.044);
    box(seat, [0.13, 0.31, 0.66], 0.06, ink, 0.4, -0.22, -0.09);
  }
  const dock = group(root, 0, -0.6, 1.25);
  box(dock, [2.76, 0.32, 0.14], 0.07, ink, 0, 0, 0);
  box(dock, [2.3, 0.037, 0.03], 0.014, 0xad96ca, 0, 0, 0.08);
  const bar = box(dock, [1, 0.05, 0.03], 0.014, 0xffb457, 0, 0, 0.1);
  return (t) => {
    root.rotation.y = 0.22 * Math.sin(t);
    bar.scale.x = 0.65 + 0.2 * t;
    bar.position.x = -1.15 + bar.scale.x / 2;
  };
}
export function history(root, view) {
  const cards = [landscape(1), landscape(2), view].map((material, i) => {
    const s = [-1, 1, 0][i];
    const g = group(
      root,
      s * 1.37,
      Math.abs(s) * 0.5 - 0.28,
      s === 0 ? 0.84 : -0.7,
    );
    g.rotation.set(0.08, -s * 0.43, -s * 0.16);
    box(g, [3.26, 1.93, 0.14], 0.07, porcelain, 0, 0, 0);
    panel(g, 3.12, 1.78, material, 0, 0, 0.073);
    box(g, [2.8, 0.055, 0.035], 0.016, 0x72618c, 0, -0.72, 0.1);
    box(g, [1.55, 0.055, 0.04], 0.016, 0xffb457, -0.625, -0.72, 0.11);
    return g;
  });
  return (t) => {
    cards[2].position.z = 0.72 + 0.44 * Math.sin(0.7 * t);
  };
}
