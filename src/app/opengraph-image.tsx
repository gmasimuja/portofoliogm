import { ImageResponse } from "next/og";

export const alt =
  "Gantang Masimuja, M.T. — konsultan geofisika dan geoteknik: MASW, seismic downhole, geolistrik, pemodelan 3D, GPR";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const layers = [
  { color: "#d6b25e", h: 34 },
  { color: "#8fb18c", h: 48 },
  { color: "#3d8783", h: 58 },
  { color: "#285b78", h: 64 },
  { color: "#1b3550", h: 76 },
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#f4f6f5",
          color: "#13212c",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "64px 72px 0",
            flexGrow: 1,
          }}
        >
          <div style={{ fontSize: 30, color: "#4a5965" }}>
            Konsultan geofisika dan geoteknik · Laboratorium Fisika Bumi ITB
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              marginTop: 22,
            }}
          >
            Gantang Masimuja, M.T.
          </div>
          <div style={{ fontSize: 34, color: "#4a5965", marginTop: 22, lineHeight: 1.35 }}>
            MASW · Seismic downhole & crosshole · Geolistrik/ERT · Pemodelan 3D · GPR
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          {layers.map((l) => (
            <div key={l.color} style={{ display: "flex", height: l.h, background: l.color }} />
          ))}
          <div
            style={{
              position: "absolute",
              left: 760,
              top: 70,
              width: 190,
              height: 92,
              borderRadius: 999,
              background: "#d6b25e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{ width: 110, height: 50, borderRadius: 999, background: "#c45a2c" }}
            />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
