// Small isometric drawing kit for the page illustrations. Units are metres; one kit per drawing.
const O = "#f36823", INK = "#07080a", SKIN = ["#b77d55", "#e3b48f", "#8a5a3b", "#d29b72"];

const shade = (hex, by) => `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * by).toString(16).padStart(2, "0")).join("")}`;

export function isoKit({ x: ox, y: oy, u = 26, rise = 24 }) {
  const at = (x, y, z = 0) => [ox + (x - y) * u, oy + (x + y) * u * 0.5 - z * rise];
  const pts = (list) => list.map((p) => at(...p).map((n) => n.toFixed(1)).join()).join(" ");
  let id = 0;
  const key = () => { id += 1; return id; };

  const poly = (list, fill, props) => <polygon key={key()} points={pts(list)} fill={fill} {...props} />;
  const line = (list, stroke, w = 2, props) => <polyline key={key()} points={pts(list)} fill="none" stroke={stroke} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" {...props} />;
  const box = (x, y, z, w, d, h, fill) => (
    <g key={key()}>
      {poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], shade(fill, 0.74))}
      {poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], shade(fill, 0.88))}
      {poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], fill)}
    </g>
  );
  const frame = (x, y, z, w, d, h, stroke) => (
    <g key={key()}>
      {line([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z], [x, y, z]], stroke)}
      {line([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h], [x, y, z + h]], stroke)}
      {[[x, y], [x + w, y], [x + w, y + d], [x, y + d]].map(([a, b]) => line([[a, b, z], [a, b, z + h]], stroke))}
    </g>
  );
  const drum = (x, y, z, r, h, fill, band = O) => {
    const [cx, base] = at(x, y, z), a = Math.SQRT2 * r * u, b = a / 2, t = h * rise;
    const side = (top, bottom) => `M${cx - a} ${top}A${a} ${b} 0 0 0 ${cx + a} ${top}V${bottom}A${a} ${b} 0 0 1 ${cx - a} ${bottom}Z`;
    return (
      <g key={key()}>
        <path d={side(base - t, base)} fill={shade(fill, 0.9)} />
        <path d={side(base - t * 0.22, base)} fill={band} />
        <ellipse cx={cx} cy={base - t} rx={a} ry={b} fill={shade(fill, 0.78)} />
        <ellipse cx={cx} cy={base - t} rx={a * 0.92} ry={b * 0.9} fill={fill} />
      </g>
    );
  };
  // The logo's crescent as a standing arch, facing right
  const arch = (x, y, z, s = 1, fill = "#ffffff", edge = O) => {
    const curve = (p) => Array.from({ length: 15 }, (_, i) => {
      const t = i / 14, m = 1 - t;
      return [0, 1].map((k) => m ** 3 * p[0][k] + 3 * m * m * t * p[1][k] + 3 * m * t * t * p[2][k] + t ** 3 * p[3][k]);
    });
    const shape = [...curve([[0, 0], [0.2, 3], [-1.4, 4.9], [-5, 5.4]]), ...curve([[-5, 4.95], [-2.6, 4.4], [-1.9, 2.6], [-1.8, 0]])];
    const slice = (dx) => shape.map(([a, b]) => [x + dx, y + a * s, z + b * s]);
    const hole = Array.from({ length: 24 }, (_, i) => [x + 0.4, y + (-0.92 + Math.cos(i * 0.2618) * 0.5) * s, z + (1.4 + Math.sin(i * 0.2618) * 0.5) * s]);
    return <g key={key()}>{[0, 0.08, 0.16, 0.24, 0.32].map((dx) => poly(slice(dx), edge))}{poly(slice(0.4), fill)}{poly(hole, edge)}</g>;
  };
  const person = (x, y, z = 0, coat = INK, tone = 0) => {
    const [cx, cy] = at(x, y, z), h = 1.7 * rise;
    return (
      <g key={key()}>
        <ellipse cx={cx} cy={cy} rx="8" ry="4" fill="#000" opacity="0.22" />
        <rect x={cx - 5.5} y={cy - h * 0.8} width="11" height={h * 0.8} rx="5.5" fill={coat} />
        <circle cx={cx} cy={cy - h * 0.94} r="5.2" fill={SKIN[tone % 4]} />
      </g>
    );
  };
  // Lettering on a wall: dir 1 runs along x, -1 runs back along y
  const text = (x, y, z, label, size, fill, dir = 1) => {
    const [cx, cy] = at(x, y, z);
    return <text key={key()} transform={`matrix(${u} ${dir * u * 0.5} 0 ${rise} ${cx} ${cy})`} fontSize={size} fill={fill} textAnchor="middle" dominantBaseline="central" fontWeight="800">{label}</text>;
  };
  return { at, poly, line, box, frame, drum, arch, person, text };
}
