import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  const nodes = [
    { left: 15, top: 13 },
    { left: 43, top: 13 },
    { left: 29, top: 39 },
  ];

  return new ImageResponse(
    (
      <div style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: 13,
        background: "#F5E7E9",
      }}>
        <div style={{ position: "absolute", left: 19, top: 17, width: 28, height: 3, background: "#A35D76" }} />
        <div style={{ position: "absolute", left: 12, top: 29, width: 32, height: 3, transform: "rotate(58deg)", background: "#A35D76" }} />
        <div style={{ position: "absolute", left: 26, top: 29, width: 32, height: 3, transform: "rotate(-58deg)", background: "#A35D76" }} />
        {nodes.map(({ left, top }) => (
          <div key={left} style={{ position: "absolute", left, top, width: 10, height: 10, borderRadius: 5, background: "#85435F" }} />
        ))}
      </div>
    ),
    size,
  );
}
