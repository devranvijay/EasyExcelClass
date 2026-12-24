import { ImageResponse } from "next/og";

export const alt = "EasyExcelClass – Learn Excel the easy way";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "#107c41",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 36, opacity: 0.85 }}>EasyExcelClass</div>
        <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -4, lineHeight: 1.02, marginTop: 20 }}>
          Excel, made easy.
        </div>
        <div style={{ fontSize: 36, marginTop: 28, opacity: 0.9 }}>
          Free lessons on formulas, pivot tables and dashboards
        </div>
      </div>
    ),
    size,
  );
}
