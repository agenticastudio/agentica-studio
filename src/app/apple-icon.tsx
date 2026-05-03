import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0a0b0e",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          width="120"
          height="120"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M 48 6 L 7 92 L 30 92 L 48 50 L 50 50 L 50 30 Z" fill="#f4f5f2" />
          <path d="M 52 6 L 93 92 L 70 92 L 52 50 L 50 50 L 50 30 Z" fill="#f4f5f2" />
          <path d="M 50 56 L 30 92 L 70 92 Z" fill="#2A4DDB" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
