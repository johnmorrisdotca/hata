// Original flag drawings by the package's author, dedicated under CC0 1.0.
// The coordinates come from the notices' dimensioned construction figures.

type Point = readonly [number, number];

const pointOnLine = ([x, y]: Point, [endX, endY]: Point, distance: number): Point => {
  const dx = endX - x;
  const dy = endY - y;
  const scale = distance / Math.hypot(dx, dy);
  return [x + dx * scale, y + dy * scale];
};

const intersections = ([x, y]: Point, radius: number, [otherX, otherY]: Point, otherRadius: number): [Point, Point] => {
  const dx = otherX - x;
  const dy = otherY - y;
  const distance = Math.hypot(dx, dy);
  const along = (radius ** 2 - otherRadius ** 2 + distance ** 2) / (2 * distance);
  const across = Math.sqrt(radius ** 2 - along ** 2);
  const [midX, midY] = pointOnLine([x, y], [otherX, otherY], along);
  const offX = -dy * across / distance;
  const offY = dx * across / distance;
  return [[midX + offX, midY + offY], [midX - offX, midY - offY]];
};

const number = (value: number): string => String(Number(value.toFixed(6)));
const point = ([x, y]: Point): string => `${number(x)} ${number(y)}`;
const arc = (radius: number, sweep: 0 | 1, to: Point, large: 0 | 1 = 0): string => `A ${number(radius)} ${number(radius)} 0 ${large} ${sweep} ${point(to)}`;

const height = 300;
const width = 450;
const markHeight = height * 3 / 5;
const flag = (colour: string, centre: Point, scale: number, path: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><path fill="${colour}" d="M0 0h${width}v${height}H0z"/><path fill="#fff" transform="translate(${point(centre)}) scale(${number(scale)})" d="${path}"/></svg>`;

function hiroshima(): string {
  // Figure 1.2 sets the outer diameter to 100. O2 is 20 above O1, O3 is 28 from O1 at 60°,
  // and O4 is 12 from O3 toward the bottom of the outer circle. O4's arc has radius 42.
  const outer = 50;
  const lower = 42;
  const o1: Point = [0, 0];
  const o2: Point = [0, -20];
  const o3: Point = [28 * Math.cos(Math.PI / 3), -28 * Math.sin(Math.PI / 3)];
  const o4 = pointOnLine(o3, [0, outer], 12);

  // The ray O2–O3 meets the outer circle at the shared tangent of the two upper arcs.
  const dx = o3[0] - o2[0];
  const dy = o3[1] - o2[1];
  const separation = Math.hypot(dx, dy);
  const projection = o2[1] * dy / separation;
  const middle = -projection + Math.sqrt(projection ** 2 + outer ** 2 - o2[1] ** 2);
  const small = middle - separation;
  const tangent = pointOnLine(o2, o3, middle);
  const [, top] = intersections(o1, outer, o3, small);
  const [leftCusp] = intersections(o2, middle, o4, lower);
  const [, rightCusp] = intersections(o4, lower, o1, outer);
  const path = [`M ${point(top)}`, arc(small, 0, tangent, 1), arc(middle, 1, leftCusp), arc(lower, 0, rightCusp), arc(outer, 1, top, 1), "Z"].join(" ");
  return flag("#ad3643", [width / 2, height / 2], markHeight / (2 * outer), path);
}

function kagawa(): string {
  // The 10×10 construction grid has a baseline at y=9. The marked 12.5 span from (-2.5, 10)
  // gives the outer right arc. Reflection in x=5 gives the left arc. The inner arch and the two
  // edges of the diagonal stroke share those centres, at radii 10.5, 9.5 and 7.5 from the grid.
  const right: Point = [-2.5, 10];
  const left: Point = [12.5, 10];
  const outer = 12.5;
  const inner = 10.5;
  const strokeOuter = 9.5;
  const strokeInner = 7.5;
  const baseline = 9;
  const [, apex] = intersections(right, outer, left, outer);
  const [, innerApex] = intersections(right, inner, left, inner);
  const [, innerHigh] = intersections(right, strokeOuter, left, inner);
  const [, innerLow] = intersections(right, strokeInner, left, inner);
  const [, outerLow] = intersections(right, strokeInner, left, outer);
  const [, outerHigh] = intersections(right, strokeOuter, left, outer);
  const rightFoot = (radius: number): Point => [right[0] + Math.sqrt(radius ** 2 - (right[1] - baseline) ** 2), baseline];
  const leftFoot = (radius: number): Point => [10 - rightFoot(radius)[0], baseline];
  const hoistEdge = (radius: number): Point => [0, right[1] - Math.sqrt(radius ** 2 - right[0] ** 2)];
  const path = [
    `M ${point(apex)}`,
    arc(outer, 1, rightFoot(outer)),
    `L ${point(rightFoot(inner))}`,
    arc(inner, 0, innerApex),
    arc(inner, 0, innerHigh),
    arc(strokeOuter, 1, rightFoot(strokeOuter)),
    `L ${point(rightFoot(strokeInner))}`,
    arc(strokeInner, 0, innerLow),
    arc(inner, 0, leftFoot(inner)),
    `L ${point(leftFoot(outer))}`,
    arc(outer, 1, outerLow),
    arc(strokeInner, 0, hoistEdge(strokeInner)),
    `L ${point(hoistEdge(strokeOuter))}`,
    arc(strokeOuter, 1, outerHigh),
    arc(outer, 1, apex),
    "Z",
  ].join(" ");

  // C is the midpoint between the apex and the baseline on x=5. C sits 1/50 of the flag height above centre.
  const scale = markHeight / baseline;
  const centreY = height / 2 - height / 50;
  return flag("#005a2d", [width / 2 - apex[0] * scale, centreY - markHeight / 2], scale, path);
}

interface PrefectureFlag {
  citation: string;
  url: string;
  read: string;
  draw: () => string;
}

const PREFECTURE_FLAGS: Readonly<Record<string, PrefectureFlag | undefined>> = {
  "JP-34": {
    citation: "Hiroshima Prefectural Notice No. 572 (1968-07-16), 広島県県章および県旗の制定",
    url: "https://web.archive.org/web/20110719225247id_/http://www.pref.hiroshima.lg.jp/soumu/bunsyo/kenhouki/reiki_honbun/r2000023001.html",
    read: "2026-12-12",
    draw: hiroshima,
  },
  "JP-37": {
    citation: "Kagawa Prefectural Public Notice No. 295 (1977-10-01), 県章及び県旗",
    url: "https://web.archive.org/web/20141016051302id_/http://www.pref.kagawa.jp/somugakuji/hoki/d1w_reiki/35290235029500000000/35290235029500000000/35290235029500000000_j.html",
    read: "2026-12-12",
    draw: kagawa,
  },
};

export { PREFECTURE_FLAGS };
