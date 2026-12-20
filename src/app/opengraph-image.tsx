import { ImageResponse } from "next/og";

export const alt = "Danislav Kanev — Software Engineer. I build the systems behind the experience.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const nodes: [number, number][] = [
  [700, 170],
  [700, 300],
  [700, 440],
  [860, 230],
  [860, 400],
  [1020, 170],
  [1020, 320],
  [1020, 470],
];
const edges: [number, number][] = [
  [0, 3],
  [1, 3],
  [2, 4],
  [3, 5],
  [3, 6],
  [4, 6],
  [4, 7],
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0b0d12",
          color: "#f4f4f5",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <svg width="1200" height="630" style={{ position: "absolute", inset: 0 }}>
          {edges.map(([a, b], i) => {
            const [x1, y1] = nodes[a];
            const [x2, y2] = nodes[b];
            const dx = (x2 - x1) * 0.55;
            return (
              <path
                key={i}
                d={`M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}`}
                stroke="#292d38"
                strokeWidth="2"
                fill="none"
              />
            );
          })}
          {nodes.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="9"
              fill="#141821"
              stroke={i >= 5 ? "#f2b872" : "#8b9dff"}
              strokeWidth="2"
            />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", padding: "72px", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", fontSize: 22, color: "#969ba8", letterSpacing: 3, textTransform: "uppercase" }}>
            Danislav Kanev · Software Engineer
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 600, letterSpacing: -3, lineHeight: 1 }}>
            <span>I build the</span>
            <span style={{ color: "#8b9dff" }}>systems</span>
            <span>behind the experience.</span>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#969ba8" }}>
            Backend · API integrations · Data infrastructure · Automation
          </div>
        </div>
      </div>
    ),
    size,
  );
}
