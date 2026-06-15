import type { CSSProperties } from "react";

export default function Grain({
  id,
  opacity = 0.4,
  blend = "overlay",
  freq = "0.8",
}: {
  id: string;
  opacity?: number;
  blend?: string;
  freq?: string;
}) {
  return (
    <svg
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        opacity,
        mixBlendMode: blend as CSSProperties["mixBlendMode"],
        pointerEvents: "none",
      }}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={2} stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}
