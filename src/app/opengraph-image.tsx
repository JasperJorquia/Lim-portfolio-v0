import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = profile.seo.title;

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
          background: "#FAF9F6",
          color: "#141413",
          padding: "72px 84px",
          border: "1px solid #E5E5E0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #E5E5E0",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#141413",
                color: "#FAF9F6",
                fontSize: "18px",
                fontWeight: 700,
                borderRadius: "6px",
              }}
            >
              {profile.initials}
            </div>
            <span style={{ fontSize: "20px", color: "#6E6D68" }}>
              {profile.role}
            </span>
          </div>
          <span style={{ fontSize: "18px", color: "#1D4ED8", fontWeight: 600 }}>
            {profile.availability}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#6E6D68",
              lineHeight: 1.35,
              maxWidth: "920px",
            }}
          >
            {profile.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E5E0",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#6E6D68",
          }}
        >
          <span>Next.js · TypeScript · Tailwind CSS · MySQL · AI Automation</span>
          <span>{profile.location}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
