import { isoKit } from "./isoKit";

const O = "#f36823", INK = "#07080a", W = "#ffffff", G = "#c9cfd2", C = "#3c4043", D = "#2a2e31";

// Services: a stall pulled apart into the things we make.
function Kit() {
  const k = isoKit({ x: 450, y: 535, u: 30, rise: 26 });
  const guide = [[-3, 3], [3, 3], [3, -3]].map(([x, y]) => k.line([[x, y, 0.3], [x, y, 14.5]], INK, 1.5, { strokeDasharray: "3 8" }));
  return (
    <>
      {k.box(-3, -3, 0, 6, 6, 0.35, C)}
      {guide}
      <g className="lift lift--1">
        {k.box(-2.6, -2.4, 2.8, 0.7, 2.6, 1, W)}
        {k.box(-0.2, -0.4, 2.8, 0.9, 0.9, 0.75, W)}
        {k.drum(1.9, -1.5, 2.8, 0.35, 0.55, INK, W)}
        {k.drum(-1, 1.7, 2.8, 0.35, 0.55, INK, W)}
        {k.box(1.2, 1.2, 2.8, 1.5, 0.7, 1, INK)}
      </g>
      <g className="lift lift--2">
        {k.box(-3, -3, 6.2, 6, 0.25, 3.2, W)}
        {k.box(-3, -3, 6.2, 0.25, 6, 3.2, INK)}
        {k.text(0.2, -2.75, 7.9, "StallCraft", 1.15, INK)}
        {[0, 1, 2].map((i) => k.poly([[-2.75, 2.4 - i * 1.7, 7], [-2.75, 1.2 - i * 1.7, 7], [-2.75, 1.2 - i * 1.7, 8.6], [-2.75, 2.4 - i * 1.7, 8.6]], O))}
      </g>
      <g className="lift lift--3">{k.drum(0, 0, 13, 1.9, 1.3, W, INK)}</g>
    </>
  );
}

// Work: five stalls that share an aisle and nothing else.
function Street() {
  const k = isoKit({ x: 455, y: 335, u: 27, rise: 25 });
  const plot = (x, color = C) => k.box(x - 2.1, -2.1, 0, 4.2, 4.2, 0.18, color);
  const walls = (x, a, b, h = 2.8) => [k.box(x - 2.1, -2.1, 0.18, 4.2, 0.2, h, a), k.box(x - 2.1, -2.1, 0.18, 0.2, 4.2, h, b)];
  return (
    <>
      {k.poly([[-14, 2.6], [14, 2.6], [14, 5.4], [-14, 5.4]], O)}
      {plot(-10.4)}{walls(-10.4, W, O)}{k.drum(-10.4, 0, 4.4, 1.5, 0.9, W)}{k.box(-10.2, 0.6, 0.18, 1.6, 0.6, 1, W)}
      {plot(-5.2, G)}{k.box(-7.1, -1.9, 0.18, 1.2, 1.2, 6.4, INK)}{k.box(-5.7, -1.9, 0.18, 2.4, 0.2, 2, W)}{k.poly([[-5.9, -1.9, 4.6], [-5.9, -0.7, 4.6], [-5.9, -0.7, 6], [-5.9, -1.9, 6]], O)}{k.box(-5.6, 0.4, 0.18, 1.6, 0.6, 1, O)}
      {plot(0)}{walls(0, O, INK, 2.4)}{[0, 1, 2, 3, 4].map((i) => k.box(-2.1 + i * 0.86, -2.1, 2.9 + i * 0.45, 0.7, 4.2, 0.18, i % 2 ? W : O))}{k.box(0.2, 0.6, 0.18, 1.4, 0.6, 1, W)}
      {plot(5.2)}{walls(5.2, W, W, 2.4)}{k.box(3.1, -2.1, 2.6, 4.2, 4.2, 0.25, W)}{k.box(3.1, -2.1, 2.85, 1.9, 1.9, 2, O)}{k.box(6.9, 1.7, 0.18, 0.25, 0.25, 2.4, W)}{k.box(3.1, 1.7, 0.18, 0.25, 0.25, 2.4, W)}{k.person(6.4, 0.6, 2.85, INK, 1)}
      {plot(10.4, G)}{k.box(8.5, -1.9, 0.18, 3.8, 0.2, 2, W)}{k.box(9, 0, 0.18, 1.5, 0.6, 1, INK)}{k.arch(12, 1.9, 0.18, 0.78)}
      {[[-12, 3.4], [-8.4, 4.4], [-7.8, 4.7], [-3.4, 3.3], [-0.6, 4.5], [2.6, 3.6], [3.3, 3.7], [7.6, 4.6], [10.6, 3.5]].map(([x, y], i) => k.person(x, y, 0, i % 3 ? INK : W, i))}
    </>
  );
}

// About: build-up day. The arch is still on the hook.
function BuildUp() {
  const k = isoKit({ x: 420, y: 370, u: 30, rise: 27 });
  const vest = "#ffb000";
  const top = k.at(3.2, 0.5, 10.4);
  return (
    <>
      {k.box(-9.5, -5.6, 0.7, 5.4, 2.6, 3, W)}{k.box(-3.9, -5.4, 0.7, 1.6, 2.3, 2.1, O)}
      {[[-8.4, -3], [-6.4, -3], [-3.1, -3]].map(([x, y]) => { const [cx, cy] = k.at(x, y, 0.55); return <g key={x}><ellipse cx={cx} cy={cy} rx="12" ry="16" fill={INK} stroke="#565c60" strokeWidth="3" /></g>; })}
      {k.box(-3.5, -3.5, 0, 7, 7, 0.2, C)}
      {k.box(-3.5, -3.5, 0.2, 7, 0.25, 3.4, W)}
      {k.box(-3.5, -3.5, 0.2, 0.25, 4.2, 3.4, O)}
      {[1.2, 2.3, 3.4].map((y) => k.box(-3.5, y, 0.2, 0.12, 0.12, 3.4, G))}
      {k.box(-3.5, 0.7, 3.5, 0.12, 2.8, 0.12, G)}
      {k.line([[-2.4, -2, 0.2], [-2.4, -3, 3.8]], vest, 4)}{k.line([[-1.8, -2, 0.2], [-1.8, -3, 3.8]], vest, 4)}
      {[0, 1, 2, 3, 4].map((i) => k.line([[-2.4, -2.15 - i * 0.17, 0.8 + i * 0.6], [-1.8, -2.15 - i * 0.17, 0.8 + i * 0.6]], vest, 3))}
      {k.person(-2.1, -2.6, 2.1, vest, 2)}
      {k.box(0.2, -1.6, 0.2, 1.5, 1.1, 1, "#c89a62")}{k.box(0.5, -1.4, 1.2, 1, 0.8, 0.7, "#c89a62")}
      {k.person(-0.6, 0.6, 0.2, vest, 0)}
      <g className="swing" style={{ transformOrigin: `${top[0]}px -80px` }}>
        <path d={`M${top[0]} -80V${top[1]}`} stroke={G} strokeWidth="3" />
        {k.line([[3.2, 2.1, 7.4], [3.2, 0.5, 10.4], [3.2, -1.1, 8.1]], G, 2.5)}
        {k.arch(3, 3, 2.6, 0.98)}
      </g>
      {k.person(4.6, 4.2, 0, vest, 1)}{k.person(1.4, 4.6, 0, vest, 3)}
      {k.box(5.2, -2, 0, 1.3, 1.3, 1.1, "#c89a62")}
    </>
  );
}

// Clients: what people say, standing up like signs.
function Voices() {
  const k = isoKit({ x: 450, y: 330, u: 30, rise: 28 });
  const bubble = (x, y, z, w, h, fill, mark, ink, delay) => (
    <g key={x} className="bob" style={{ animationDelay: delay }}>
      {k.poly([[x + 0.6, y + 0.3, z + 0.05], [x + 1.5, y + 0.3, z + 0.05], [x + 0.5, y + 0.3, z - 0.9]], fill)}
      {k.box(x, y, z, w, 0.35, h, fill)}
      {mark === "lines"
        ? [0.72, 0.48, 0.24].map((t, i) => k.poly([[x + 0.4, y + 0.36, z + h * t], [x + w - (i === 2 ? w * 0.45 : 0.4), y + 0.36, z + h * t], [x + w - (i === 2 ? w * 0.45 : 0.4), y + 0.36, z + h * t + 0.22], [x + 0.4, y + 0.36, z + h * t + 0.22]], ink))
        : k.text(x + w / 2, y + 0.36, z + h * mark[1], mark[0], mark[2], ink)}
    </g>
  );
  return (
    <>
      {k.box(-8, -4, 0, 4, 3, 0.4, "#b8430a")}{bubble(-7.6, -3.2, 3.4, 4.4, 2.4, W, "lines", INK, "0s")}{k.person(-6.9, -2, 0.4, INK, 1)}
      {k.box(-1.6, -3.2, 0, 4, 3.4, 0.9, "#b8430a")}{bubble(-1.2, -2.2, 4.1, 5, 3.4, INK, ["“", 0.22, 5.5], O, "-1.4s")}{k.person(-0.5, -1, 0.9, W, 2)}
      {k.box(-4.4, 2, 0, 3.6, 3, 0.6, "#b8430a")}{bubble(-4, 3, 3.5, 3.4, 2.2, C, ["Thanks", 0.5, 0.85], W, "-2.6s")}{k.person(-3.4, 3.9, 0.6, G, 3)}
      {k.box(3.4, 1.6, 0, 3.8, 3, 0.4, "#b8430a")}{bubble(3.6, 2.4, 3.5, 4, 2.3, W, "lines", O, "-0.7s")}{k.person(4.3, 3.6, 0.4, INK, 0)}
    </>
  );
}

// Contact: half drawn, half built.
function Draft() {
  const k = isoKit({ x: 440, y: 350, u: 34, rise: 31 });
  const [tx, ty] = k.at(-3.6, 3.6, 0);
  const blue = "#1c57c9";
  return (
    <>
      {k.poly([[-5.6, -5, 0], [5.4, -5, 0], [5.4, 5.4, 0], [-5.6, 5.4, 0]], W)}
      {Array.from({ length: 10 }, (_, i) => k.line([[-5.6 + i * 1.1 + 0.55, -5], [-5.6 + i * 1.1 + 0.55, 5.4]], "#e3e8ee", 1))}
      {Array.from({ length: 9 }, (_, i) => k.line([[-5.6, -4 + i * 1.1], [5.4, -4 + i * 1.1]], "#e3e8ee", 1))}
      {k.poly([[0, -3.6], [3.6, -3.6], [3.6, 3.6], [0, 3.6]], C)}
      {k.box(0, -3.6, 0, 3.6, 0.3, 3.6, W)}{k.poly([[0.5, -3.28, 0.9], [3.2, -3.28, 0.9], [3.2, -3.28, 2.9], [0.5, -3.28, 2.9]], O)}
      {k.frame(-3.6, -3.6, 0, 3.6, 0.3, 3.6, blue)}{k.frame(-3.6, -3.6, 0, 0.3, 7.2, 3.6, blue)}
      {k.line([[-3.6, 3.6], [0, 3.6]], blue, 3)}
      {k.frame(-2.4, -0.6, 0, 1.4, 0.8, 1, blue)}
      {k.box(1, 0.6, 0, 1.7, 0.8, 1, O)}{k.person(1.8, -0.3, 0, W, 1)}
      {k.arch(3.2, 3.6, 0, 0.95)}
      {k.line([[-3.6, 4.4], [3.6, 4.4]], blue, 1.5)}{k.line([[-3.6, 4.1], [-3.6, 4.7]], blue, 1.5)}{k.line([[3.6, 4.1], [3.6, 4.7]], blue, 1.5)}
      <g className="pencil" transform={`translate(${tx} ${ty})`}>
        <g transform="rotate(-24)">
          <path d="M0 0L13 -34H-13Z" fill="#e3b48f" /><path d="M0 0L5 -13H-5Z" fill={blue} />
          <path d="M-13 -34H-4V-215H-13Z" fill={shadeO(0.75)} /><path d="M-4 -34H5V-215H-4Z" fill={O} /><path d="M5 -34H13V-215H5Z" fill={shadeO(0.88)} />
          <path d="M-13 -215H13V-232H-13Z" fill={G} /><path d="M-13 -232H13V-246Q0 -260 -13 -246Z" fill={INK} />
        </g>
      </g>
    </>
  );
}
const shadeO = (by) => `rgb(${[243, 104, 35].map((n) => Math.round(n * by)).join()})`;

// One service: a two-storey stall, because that is the drawing people ask to see.
function UpperDeck() {
  const k = isoKit({ x: 430, y: 400, u: 34, rise: 31 });
  const rail = (a, b) => [k.line([[...a, 4.3], [...b, 4.3]], O, 4), ...[0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => k.line([[a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 3.3], [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 4.3]], O, 2.5))];
  return (
    <>
      {k.box(-4, -4, 0, 8.4, 8, 0.2, C)}
      {k.box(-4, -4, 0.2, 8, 0.25, 2.8, W)}{k.box(-4, -4, 0.2, 0.25, 8, 2.8, INK)}
      {[0, 1, 2].map((i) => k.poly([[-1.6 + i * 1.7, -3.74, 0.8], [-0.4 + i * 1.7, -3.74, 0.8], [-0.4 + i * 1.7, -3.74, 2.5], [-1.6 + i * 1.7, -3.74, 2.5]], i % 2 ? INK : O))}
      {k.person(-2.2, -0.8, 0.2, W, 1)}{k.person(-1.2, -0.2, 0.2, G, 2)}
      {k.box(-1.4, 1.8, 0.2, 2, 0.8, 1, O)}
      {k.box(1.4, 1.7, 0.2, 0.25, 0.25, 2.8, W)}{k.box(-4, 1.7, 0.2, 0.25, 0.25, 2.8, W)}
      {k.box(-4, -4, 3, 5.8, 6, 0.3, W)}
      {rail([-4, -4], [1.8, -4])}
      {k.drum(-2.2, -2, 3.3, 0.5, 0.8, INK, W)}{k.person(-3, -2, 3.3, O, 0)}{k.person(-1.4, -1.5, 3.3, INK, 3)}{k.person(0.4, 0.4, 3.3, G, 1)}
      {rail([-4, 2], [1.8, 2])}{rail([1.8, -4], [1.8, 0.4])}
      {Array.from({ length: 9 }, (_, i) => k.box(1.8, -3.6 + i * 0.62, 0.2, 1.4, 0.62, 3 - i * 0.33, i % 2 ? "#eef0f1" : W))}
      {k.person(2.5, 0.2, 1.1, INK, 2)}
      {k.drum(-1.2, -1.2, 8.6, 1.7, 1, W)}
      {[[-3, 0.4], [0.6, -3]].map(([x, y]) => { const [cx, cy] = k.at(x, y, 9.4); return <path key={x} d={`M${cx} ${cy}V-60`} stroke={INK} strokeWidth="1.5" />; })}
    </>
  );
}

// Not found: tape on the floor, and nobody home.
function EmptyPlot() {
  const k = isoKit({ x: 450, y: 330, u: 36, rise: 32 });
  const ghost = (x, y, w, d, h) => <g key={`${x}${y}`} opacity="0.55">{k.box(x, y, 0, w, 0.25, h, "#eef0f1")}{k.box(x, y, 0, 0.25, d, h, "#eef0f1")}{k.box(x + 1.2, y + d - 1.4, 0, 1.6, 0.7, 1, "#eef0f1")}</g>;
  const [cx, cy] = k.at(2.2, 2.3);
  return (
    <>
      {ghost(-9.5, -3, 5, 6, 3)}{ghost(-3, -9, 6, 4.6, 2.6)}
      {k.line([[-3, -3], [3, -3], [3, 3], [-3, 3], [-3, -3]], O, 9, { strokeDasharray: "26 12", strokeLinecap: "butt" })}
      {[[-3, -3], [3, -3], [3, 3], [-3, 3]].map(([x, y]) => [k.line([[x - 0.35, y - 0.35], [x + 0.35, y + 0.35]], INK, 5), k.line([[x + 0.35, y - 0.35], [x - 0.35, y + 0.35]], INK, 5)])}
      {k.box(-0.9, -0.4, 0, 0.14, 0.14, 1.6, INK)}{k.box(0.9, -0.4, 0, 0.14, 0.14, 1.6, INK)}{k.box(-1.4, -0.4, 1.4, 2.9, 0.18, 1.4, W)}{k.text(0.05, -0.2, 2.1, "Yours?", 0.85, INK)}
      <g transform={`translate(${cx} ${cy})`}><ellipse rx="26" ry="13" fill={shadeO(0.8)} /><path d="M-17 0L-4 -56H4L17 0A17 8.5 0 0 1 -17 0Z" fill={O} /><path d="M-11.5 -23L-8 -38H8L11.5 -23A11.5 5 0 0 1 -11.5 -23Z" fill="#fff" /></g>
      {k.person(-0.6, 2, 0, INK, 1)}
    </>
  );
}

// Each scene with the crop that frames it
const scenes = {
  kit: [Kit, "170 30 560 610"],
  street: [Street, "40 0 830 640"],
  buildup: [BuildUp, "110 20 640 560"],
  voices: [Voices, "120 -40 660 610"],
  draft: [Draft, "100 60 690 530"],
  deck: [UpperDeck, "130 -10 610 590"],
  empty: [EmptyPlot, "60 40 780 500"],
};

export default function PageArt({ name }) {
  const [Scene, viewBox] = scenes[name];
  return <svg className={`art art--${name}`} viewBox={viewBox} aria-hidden="true"><Scene /></svg>;
}
