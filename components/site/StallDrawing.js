import { signText, textOn, useBrand } from "./brand";

const U = 14; // pixels per metre, the same at every size so stalls can be compared
const RISE = 15;

// Isometric view of the plot the visitor described, drawn to scale.
export default function StallDrawing({ type, width, depth }) {
  const brand = useBrand();
  const ox = 200 - ((width - depth) * U) / 2;
  const oy = 215 - ((width + depth) * U) / 4;
  const at = (x, y, z = 0) => [ox + (x - y) * U, oy + (x + y) * U * 0.5 - z * RISE];
  const pts = (...list) => list.map((p) => at(...p).map((n) => n.toFixed(1)).join()).join(" ");
  const open = (side) => type.open.includes(side);
  const count = type.open.length;
  const text = signText(brand);
  const wall = 3;

  const Box = ({ x, y, w, d, z = 0, h, fill }) => (
    <g fill={fill}>
      <polygon points={pts([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} style={{ filter: "brightness(0.78)" }} />
      <polygon points={pts([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} style={{ filter: "brightness(0.9)" }} />
      <polygon points={pts([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} />
    </g>
  );
  const Person = ({ x, y, z = 0, coat = "#07080a" }) => {
    const [cx, cy] = at(x, y, z);
    return <g><rect x={cx - 3} y={cy - 19} width="6" height="19" rx="3" fill={coat} /><circle cx={cx} cy={cy - 23} r="3" fill="#b77d55" /></g>;
  };
  // Lettering lying on a wall: `along` is 1 for the back wall and -1 for the left one.
  const Sign = ({ x, y, z, along, room, size, color }) => {
    const [cx, cy] = at(x, y, z);
    const fit = Math.min(size, room / (text.length * 0.62));
    return <text transform={`matrix(${U} ${along * U * 0.5} 0 ${RISE} ${cx} ${cy})`} fontSize={fit} fill={color} dominantBaseline="central">{text}</text>;
  };

  const metres = [];
  for (let x = 1; x < width; x += 1) metres.push(pts([x, 0], [x, depth]));
  for (let y = 1; y < depth; y += 1) metres.push(pts([0, y], [width, y]));
  const tables = [];
  for (let x = 2.4; x < width - 1; x += 3) for (let y = 2.2; y < depth - 1.4; y += 3) tables.push([x, y]);
  const mid = [width / 2, depth / 2];
  const tower = Math.min(width, depth) * 0.26;

  return (
    <svg viewBox="0 58 400 268" role="img" aria-label={`Drawing of a ${width} by ${depth} metre ${type.name.toLowerCase()} with ${count} open ${count === 1 ? "side" : "sides"}, carrying the name ${text}`}>
      {/* the largest plot on the sliders, so every size reads against it */}
      <polygon points="200,113 385,215 200,317 15,215" fill="#eceeef" />
      <polygon points={pts([0, 0], [width, 0], [width, depth], [0, depth])} fill="#3c4043" />
      <g stroke="#565c60">{metres.map((line) => <polyline key={line} points={line} />)}</g>
      <g stroke={brand.color} strokeWidth="4" strokeLinecap="round">
        {open("back") && <polyline points={pts([0, 0], [width, 0])} />}
        {open("left") && <polyline points={pts([0, 0], [0, depth])} />}
      </g>
      {!open("back") && (
        <>
          <Box x={0} y={0} w={width} d={0.15} h={wall} fill="#eef0f1" />
          <polygon points={pts([0, 0.15, 0.5], [width, 0.15, 0.5], [width, 0.15, 0.75], [0, 0.15, 0.75])} fill={brand.color} />
          <Sign x={width / 2} y={0.15} z={1.9} along={1} room={width * 0.86} size={1.5} color="#07080a" />
        </>
      )}
      {!open("left") && (
        <>
          <Box x={0} y={0} w={0.15} d={depth} h={wall} fill={brand.color} />
          <Sign x={0.15} y={depth / 2} z={1.7} along={-1} room={depth * 0.82} size={1.3} color={textOn(brand.color)} />
        </>
      )}
      {count === 4 && <Box x={mid[0] - tower} y={mid[1] - tower} w={tower * 2} d={tower * 2} h={4.2} fill="#ffffff" />}
      {count === 4 && (
        <>
          <Sign x={mid[0]} y={mid[1] + tower} z={3.2} along={1} room={tower * 1.8} size={1.4} color="#07080a" />
          <polygon points={pts([mid[0] - tower, mid[1] + tower, 1.9], [mid[0] + tower, mid[1] + tower, 1.9], [mid[0] + tower, mid[1] + tower, 2.15], [mid[0] - tower, mid[1] + tower, 2.15])} fill={brand.color} />
        </>
      )}
      {tables.map(([x, y]) => {
        if (count === 4 && Math.abs(x - mid[0]) < tower + 0.6 && Math.abs(y - mid[1]) < tower + 0.6) return null;
        const [cx, cy] = at(x, y);
        return (
          <g key={`${x},${y}`}>
            <Person x={x - 0.75} y={y - 0.2} coat="#dfe2e3" />
            <path d={`M${cx} ${cy}V${cy - 11}`} stroke="#fff" strokeWidth="2" />
            <ellipse cx={cx} cy={cy - 12} rx="8" ry="4" fill="#fff" />
          </g>
        );
      })}
      <Box x={width - Math.min(1.7, width * 0.5)} y={depth - 1} w={Math.min(1.3, width * 0.4)} d={0.6} h={1} fill={brand.color} />
      {!open("right") && <polygon points={pts([width, 0], [width, depth], [width, depth, wall], [width, 0, wall])} fill="#cfd4d6" fillOpacity="0.35" stroke="#50565a" />}
      <g stroke={brand.color} strokeWidth="4" strokeLinecap="round">
        <polyline points={pts([0, depth], [width, depth])} />
        {open("right") && <polyline points={pts([width, 0], [width, depth])} />}
      </g>
      <Person x={width * 0.35} y={depth + 1} />
      <Person x={width * 0.35 + 0.8} y={depth + 1.2} />
      {open("right") && <Person x={width + 1} y={depth * 0.4} />}
      {open("right") && <Person x={width + 1.2} y={depth * 0.7} />}
    </svg>
  );
}
