import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#141413",
          color: "#FAF9F6",
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: "-0.04em",
          borderRadius: 6,
          border: "1px solid #2A2A27",
        }}
      >
        {profile.initials}
      </div>
    ),
    { ...size }
  );
}
