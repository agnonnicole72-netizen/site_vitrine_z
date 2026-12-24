type Point = [x: number, y: number, arrondi?: boolean]

/* Staircase outline with rounded corners, in 0-1 units; ratio = height / width */
function trace(points: Point[], rayon: number, ratio: number) {
  const n = points.length
  const f = (v: number) => v.toFixed(4)
  return points
    .map(([x, y, arrondi = true], i) => {
      if (!arrondi) return `${i ? "L" : "M"}${f(x)} ${f(y)}`
      const vers = ([px, py]: Point) => [
        x + Math.sign(px - x) * rayon,
        y + Math.sign(py - y) * (rayon / ratio),
      ]
      const [ax, ay] = vers(points[(i + n - 1) % n])
      const [bx, by] = vers(points[(i + 1) % n])
      return `${i ? "L" : "M"}${f(ax)} ${f(ay)}Q${f(x)} ${f(y)} ${f(bx)} ${f(by)}`
    })
    .join("") + "Z"
}

const montante = trace(
  [[0, 0.32], [0.21, 0.32], [0.21, 0.16], [0.42, 0.16], [0.42, 0], [1, 0], [1, 1, false], [0, 1, false]],
  0.05,
  1.05,
)
const descendante = trace(
  [[0, 0], [1, 0], [1, 0.7], [0.8, 0.7], [0.8, 0.85], [0.6, 0.85], [0.6, 1], [0, 1]],
  0.05,
  1,
)

export default function Decoupes() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <clipPath id="marches-montantes" clipPathUnits="objectBoundingBox"><path d={montante} /></clipPath>
      <clipPath id="marches-descendantes" clipPathUnits="objectBoundingBox"><path d={descendante} /></clipPath>
    </svg>
  )
}
