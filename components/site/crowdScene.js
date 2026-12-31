import { signText, textOn } from "./brand";

// An exhibition hall seen from above. Visitors wander the aisles until one stall lights up,
// then they start choosing the aisles that lead to it.
const PITCH = 5; // distance between aisles, in metres
const HALF = 1.7; // half a neighbour's stall
const OWN = 3.6; // half of the visitor's stall
const LIFT = 0.92; // how tall one metre looks

function random(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export function createCrowd(canvas, { still, focus }) {
  const ctx = canvas.getContext("2d");
  const rand = random(77);
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const font = getComputedStyle(canvas).fontFamily;
  const sign = document.createElement("canvas");
  let brand = { name: "", color: "#f36823" };
  let width = 0, height = 0, u = 20, ox = 0, oy = 0, ratio = 1;
  let stalls = [], people = [], nodes = new Map();
  let rise = still ? 1 : 0, spin = 0.1, frame = 0, last = 0;

  const px = (x, y) => ox + (x - y) * u;
  const py = (x, y, z = 0) => oy + (x + y) * 0.5 * u - z * u * LIFT;

  function poly(points, fill, stroke) {
    ctx.beginPath();
    points.forEach(([x, y, z], i) => (i ? ctx.lineTo(px(x, y), py(x, y, z)) : ctx.moveTo(px(x, y), py(x, y, z))));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
  }
  function block(x0, y0, x1, y1, z0, z1, [top, right, left], line) {
    poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], right, line);
    poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], left, line);
    poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], top, line);
  }

  const dull = ["#2b3136", "#15191c", "#1e2327"];
  const line = "#3a4248";
  function neighbour({ x, y, kind, tall }) {
    const [a, b, c, d] = [x - HALF, y - HALF, x + HALF, y + HALF];
    ctx.lineWidth = 1;
    poly([[a, b, 0], [c, b, 0], [c, d, 0], [a, d, 0]], "#14181b", line);
    if (kind === 0) { // shell scheme: two walls, a header and a table
      block(a, b, c, b + 0.12, 0, tall, dull, line);
      block(a, b, a + 0.12, d, 0, tall, dull, line);
      block(x - 0.2, y + 0.3, x + 1.1, y + 0.9, 0, 0.75, dull, line);
      block(a, d - 0.12, c, d, tall - 0.45, tall, dull, line);
    } else if (kind === 1) { // corner tower
      block(a, b, a + 1.1, b + 1.1, 0, tall + 1.3, dull, line);
      block(a + 1.1, b, c, b + 0.12, 0, tall * 0.7, dull, line);
      block(x + 0.2, y + 0.2, x + 1.2, y + 1.2, 0, 0.75, dull, line);
    } else if (kind === 2) { // upper deck
      block(a, b, c, b + 0.12, 0, tall, dull, line);
      for (const [i, j] of [[a, d - 0.2], [c - 0.2, b], [c - 0.2, d - 0.2]]) block(i, j, i + 0.2, j + 0.2, 0, tall, dull, line);
      block(a, b, c, d, tall, tall + 0.2, dull, line);
      block(a, b, x, y, tall + 0.2, tall + 1.1, dull, line);
    } else { // open island with a hanging frame
      block(x - 0.9, y - 0.9, x + 0.3, y + 0.3, 0, 1, dull, line);
      block(a + 0.4, b + 0.4, c - 0.4, d - 0.4, tall + 0.3, tall + 0.8, dull, line);
    }
  }

  function sheen(color, amount) {
    const n = [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
    return `rgb(${n.map((v) => Math.round(amount < 0 ? v * (1 + amount) : v + (255 - v) * amount)).join()})`;
  }
  const step = (from, to) => {
    const t = Math.min(1, Math.max(0, (rise - from) / (to - from)));
    return 1 - (1 - t) ** 3;
  };

  function wallText(x, y, z, dx, size, color, room) {
    const text = signText(brand);
    ctx.save();
    ctx.transform(u, dx * 0.5 * u, 0, u * LIFT, px(x, y), py(x, y, z));
    ctx.font = `800 100px ${font}`;
    const fit = Math.min(size / 100, room / ctx.measureText(text).width);
    ctx.scale(fit, fit);
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  function ownStall() {
    const c = brand.color;
    const tint = [sheen(c, 0.12), sheen(c, -0.28), sheen(c, -0.1)];
    const white = ["#ffffff", "#cfd4d6", "#eceeef"];
    const wall = 3.5 * step(0.1, 0.45);
    ctx.save();
    ctx.translate(px(0, 0), py(0, 0));
    ctx.scale(1, 0.5);
    const light = ctx.createRadialGradient(0, 0, 0, 0, 0, u * 13);
    light.addColorStop(0, `${c}88`);
    light.addColorStop(1, `${c}00`);
    ctx.globalAlpha = step(0.5, 1);
    ctx.fillStyle = light;
    ctx.fillRect(-u * 13, -u * 13, u * 26, u * 26);
    ctx.restore();

    block(-OWN, -OWN, OWN, OWN, 0, 0.22 * step(0, 0.15), ["#3c4043", tint[1], tint[2]]);
    if (wall > 0.05) {
      block(-OWN, -OWN, OWN, -OWN + 0.25, 0.22, wall, white);
      block(-OWN, -OWN, -OWN + 0.25, OWN, 0.22, wall, tint);
      if (step(0.35, 0.6) > 0.95) {
        wallText(0.1, -OWN + 0.25, 2.2, 1, 1.5, "#07080a", 6.2);
        poly([[-3.2, -OWN + 0.25, 1.05], [3.4, -OWN + 0.25, 1.05], [3.4, -OWN + 0.25, 1.2], [-3.2, -OWN + 0.25, 1.2]], c);
        wallText(-OWN + 0.25, 0, 2, -1, 1.3, textOn(c), 6);
      }
    }
    const fit = step(0.5, 0.75);
    if (fit > 0.05) {
      block(-2.6, -2.6, -1.8, 0.4, 0.22, 0.22 + 0.9 * fit, white);
      block(1.2, -2.4, 2.8, -1.7, 0.22, 0.22 + 0.9 * fit, tint);
    }
  }

  // The front arch: the logo's crescent, standing on the open corner.
  function arch() {
    const grow = step(0.35, 0.7);
    if (grow < 0.05) return;
    const outline = [];
    const curve = (p0, p1, p2, p3) => {
      for (let i = 0; i <= 14; i += 1) {
        const t = i / 14, m = 1 - t;
        outline.push([0, 1].map((k) => m ** 3 * p0[k] + 3 * m * m * t * p1[k] + 3 * m * t * t * p2[k] + t ** 3 * p3[k]));
      }
    };
    curve([3.5, 0.2], [3.7, 3.4], [2, 5.4], [-2.6, 5.9]);
    curve([-2.6, 5.4], [0.4, 4.9], [1.4, 3], [1.5, 0.2]);
    for (let i = 0; i <= 8; i += 1) {
      const x = OWN - 0.45 + i * 0.05;
      poly(outline.map(([y, z]) => [x, y, 0.22 + (z - 0.2) * grow]), i === 8 ? "#ffffff" : sheen(brand.color, -0.15));
    }
    const hole = [];
    for (let i = 0; i < 28; i += 1) hole.push([OWN - 0.05, 2.45 + Math.cos((i / 28) * 6.283) * 0.6, 1.6 * grow + 0.1 + Math.sin((i / 28) * 6.283) * 0.6 * grow]);
    poly(hole, brand.color);
  }

  // Hanging ring sign. The name is wrapped round it one pixel column at a time.
  function ring() {
    const drop = step(0.55, 1);
    if (drop < 0.02) return;
    const R = 1.75, H = 1.15;
    const A = Math.SQRT2 * R * u, B = A / 2, tall = H * u * LIFT;
    const cx = px(-0.7, -0.7), top = py(-0.7, -0.7, 5.6 + (1 - drop) * 9) - tall;
    ctx.globalAlpha = drop;
    ctx.strokeStyle = "#8b9399";
    ctx.beginPath();
    for (const side of [-0.7, 0, 0.7]) { ctx.moveTo(cx + side * A, top); ctx.lineTo(cx + side * A * 0.3, -10); }
    ctx.stroke();
    ctx.fillStyle = sheen(brand.color, -0.45);
    ctx.beginPath(); ctx.ellipse(cx, top, A, B, 0, 0, Math.PI * 2); ctx.fill();
    for (let x = -A; x < A; x += 1) {
      const angle = Math.acos(x / A);
      const at = (((1 - angle / (Math.PI * 2) + spin) % 1) + 1) % 1;
      ctx.drawImage(sign, Math.min(sign.width - 2, at * sign.width), 0, 2, sign.height, cx + x, top + Math.sin(angle) * B, 1.6, tall);
    }
    ctx.globalAlpha = 1;
  }

  function paintSign() {
    sign.width = 2400; sign.height = 252;
    const s = sign.getContext("2d");
    s.fillStyle = "#ffffff"; s.fillRect(0, 0, 2400, 252);
    s.fillStyle = brand.color; s.fillRect(0, 214, 2400, 38);
    s.fillStyle = "#07080a"; s.textAlign = "center"; s.textBaseline = "middle";
    s.font = `800 170px ${font}`;
    const text = signText(brand);
    const natural = s.measureText(text).width;
    const times = natural < 640 ? 3 : 2;
    const fit = Math.min(1, (2400 / times - 110) / natural);
    s.font = `800 ${170 * fit}px ${font}`;
    for (let i = 0; i < times; i += 1) s.fillText(text, (2400 / times) * (i + 0.5), 112);
  }

  function visitor(p) {
    const h = 0.95 * u, w = 0.3 * u;
    const x = px(p.x, p.y), y = py(p.x, p.y, p.inside ? 0.22 : 0) + (p.walking ? Math.abs(Math.sin(p.beat)) * -0.05 * u : 0);
    ctx.fillStyle = "rgb(0 0 0 / 0.35)";
    ctx.beginPath(); ctx.ellipse(x, y, w * 0.8, w * 0.4, 0, 0, 7); ctx.fill();
    ctx.fillStyle = p.won > 0.5 ? p.coat : "#646c72";
    ctx.beginPath(); ctx.roundRect(x - w / 2, y - h * 0.72, w, h * 0.72, w / 2); ctx.fill();
    ctx.fillStyle = p.won > 0.5 ? p.skin : "#858d93";
    ctx.beginPath(); ctx.arc(x, y - h * 0.86, w * 0.42, 0, 7); ctx.fill();
  }

  const key = (i, j) => `${i},${j}`;
  const around = ([i, j]) => [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]].filter(([a, b]) => nodes.has(key(a, b)));

  function choose(p) {
    const options = around(p.to);
    const [i, j] = p.to;
    if (rise > 0.6 && p.tired <= 0 && Math.abs(i) <= 1 && Math.abs(j) <= 1 && (i === 1 || j === 1) && rand() < 0.75) {
      const sideX = i === 1 && (j !== 1 || rand() < 0.5);
      p.inside = rand() < 0.3;
      const along = rand() * 6.4 - 3.2;
      const out = p.inside ? 0.6 + rand() * 2 : 4 + rand() * 1.3;
      p.goal = sideX ? [out, p.inside ? along * 0.55 - 0.9 : along] : [p.inside ? along * 0.4 : along, out];
      p.stay = 4 + rand() * 9;
      return;
    }
    const drawn = rise > 0.6 && p.tired <= 0 && rand() < 0.72;
    const forward = options.filter(([a, b]) => a !== p.from[0] || b !== p.from[1]);
    const next = drawn
      ? options.reduce((best, n) => (Math.abs(n[0] - 1) + Math.abs(n[1] - 1) < Math.abs(best[0] - 1) + Math.abs(best[1] - 1) ? n : best))
      : pick(forward.length ? forward : options);
    p.from = p.to;
    p.to = next || p.from;
  }

  function advance(dt) {
    if (!still) rise = Math.min(1, rise + dt / 2.6);
    spin += dt * 0.035;
    for (const p of people) {
      p.tired -= dt;
      p.beat += dt * 9;
      const target = p.goal || [p.to[0] * PITCH + p.lane[0], p.to[1] * PITCH + p.lane[1]];
      const dx = target[0] - p.x, dy = target[1] - p.y, far = Math.hypot(dx, dy);
      p.walking = far > 0.05;
      if (p.walking) {
        const move = Math.min(far, p.speed * dt);
        p.x += (dx / far) * move;
        p.y += (dy / far) * move;
      } else if (p.goal) {
        p.stay -= dt;
        if (p.stay < 0) { p.goal = null; p.inside = false; p.tired = 8 + rand() * 10; }
      } else choose(p);
      p.won += ((p.goal ? 1 : p.tired > 0 ? 0.7 : 0) - p.won) * Math.min(1, dt * 3);
    }
  }

  function draw() {
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const items = stalls.map((s) => [s.x + s.y, neighbour, s]);
    items.push([0, ownStall], [OWN - 0.3, ring], [OWN * 1.9, arch]);
    for (const p of people) items.push([p.inside ? Math.max(0.01, p.x + p.y) : p.x + p.y, visitor, p]);
    items.sort((a, b) => a[0] - b[0]);
    for (const [, paint, data] of items) paint(data);
  }

  function layout() {
    width = canvas.clientWidth; height = canvas.clientHeight;
    if (!width || !height) return;
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * ratio; canvas.height = height * ratio;
    const at = focus(width);
    u = at.unit; ox = width * at.x; oy = height * at.y;
    const seen = (x, y, pad) => px(x, y) > -pad * u && px(x, y) < width + pad * u && py(x, y) > -pad * u && py(x, y) < height + (pad + 2) * u;
    const cell = random(5);
    stalls = []; nodes = new Map();
    const list = [];
    for (let i = -14; i <= 14; i += 1) {
      for (let j = -14; j <= 14; j += 1) {
        const s = { x: (i + 0.5) * PITCH, y: (j + 0.5) * PITCH, kind: Math.floor(cell() * 4), tall: 1.9 + cell() * 0.8 };
        if (seen(s.x, s.y, 4) && !(i >= -1 && i <= 0 && j >= -1 && j <= 0)) stalls.push(s);
        if ((i || j) && seen(i * PITCH, j * PITCH, 3)) { nodes.set(key(i, j), true); list.push([i, j]); }
      }
    }
    const linked = list.filter((n) => around(n).length);
    people = Array.from({ length: Math.min(190, Math.round((width * height) / 5200)) }, () => {
      const from = pick(linked), to = pick(around(from)), t = rand();
      const lane = [rand() * 1.1 - 0.55, rand() * 1.1 - 0.55];
      return {
        from, to, lane, goal: null, inside: false, tired: 0, won: 0, stay: 0, beat: rand() * 6, speed: 1.6 + rand() * 1.1, walking: true,
        x: (from[0] + (to[0] - from[0]) * t) * PITCH + lane[0], y: (from[1] + (to[1] - from[1]) * t) * PITCH + lane[1],
        coat: pick(["#ffffff", "#ffffff", "#c9d0d4", "#8fa0ad", "#e9d9c4"]), skin: pick(["#e3b48f", "#b77d55", "#8a5a3b", "#d29b72"]),
      };
    });
    if (still) for (let i = 0; i < 500; i += 1) advance(0.05);
    draw();
  }

  const tick = (now) => {
    advance(Math.min(0.05, (now - last) / 1000 || 0));
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  };
  const resize = new ResizeObserver(layout);
  paintSign();
  resize.observe(canvas);
  document.fonts.load(`800 100px ${font}`).then(() => { paintSign(); draw(); }).catch(() => {});

  return {
    play() { if (!still && !frame) { last = performance.now(); frame = requestAnimationFrame(tick); } },
    pause() { cancelAnimationFrame(frame); frame = 0; },
    setBrand(next) { brand = next; paintSign(); if (!frame) draw(); },
    dispose() { cancelAnimationFrame(frame); resize.disconnect(); },
  };
}
