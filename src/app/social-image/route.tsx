import { ImageResponse } from "next/og";

const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    <div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "90px", color: "#f2f5ff", background: "linear-gradient(120deg, #080d1b, #172c54)" }}>
      <div style={{ display: "flex", color: "#9b8cff", fontSize: 40, marginBottom: 55 }}>✳ &nbsp; NexAura Technologies</div>
      <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.15 }}>Innovating Today.<br />Building Tomorrow.</div>
      <div style={{ display: "flex", color: "#8ee4f2", fontSize: 26, marginTop: 50 }}>AI & AUTOMATION &nbsp; / &nbsp; CLOUD &nbsp; / &nbsp; SOFTWARE</div>
    </div>, size,
  );
}
