import { ImageResponse } from "next/og";
import { PLATFORMS_LIST_TEXT } from "@/config/site";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#000000",
          color: "#FFFFFF",
          fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "24px",
            fontWeight: 500,
            letterSpacing: "-0.02em",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#FF5A1F",
            }}
          />
          <span>Clip Vault</span>
          <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 400 }}>
            by The Beyond Search
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "68px",
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            <span>We clip your launch.</span>
            <span>And make it spread.</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "rgba(255,255,255,0.65)",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            {`Short form distribution for startups and builders across ${PLATFORMS_LIST_TEXT}.`}
          </div>
        </div>

        <div
          style={{
            fontSize: "20px",
            color: "rgba(255,255,255,0.45)",
          }}
        >
          clipvault
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
