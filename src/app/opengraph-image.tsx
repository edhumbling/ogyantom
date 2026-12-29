import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { SITE_NAME, SITE_SLOGAN } from "@/lib/seo";

export const alt = `${SITE_NAME} - ${SITE_SLOGAN}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
export const runtime = "nodejs";

const logoPath = path.join(
  process.cwd(),
  "public",
  "brand",
  "fire-remnant-clan-logo.png",
);

async function getLogoDataUri() {
  const logoData = await readFile(logoPath);
  return `data:image/png;base64,${logoData.toString("base64")}`;
}

export default async function Image() {
  const logoSrc = await getLogoDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background:
            "linear-gradient(135deg, #18030f 0%, #3d0a1c 52%, #20060f 100%)",
          color: "#fff8e8",
          padding: "56px 72px",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 600 }}>
          <div
            style={{
              color: "#cfb45f",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: 10,
            }}
          >
            F R C
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>FIRE</span>
            <span>REMNANT</span>
            <span style={{ color: "#f5a03c" }}>CLAN</span>
          </div>
          <div
            style={{
              marginTop: 34,
              width: 480,
              height: 3,
              background: "#cfb45f",
            }}
          />
          <div
            style={{
              marginTop: 26,
              color: "rgba(255, 248, 232, 0.92)",
              fontSize: 27,
              fontWeight: 600,
              lineHeight: 1.45,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Preserved by Grace {"\u2022"} Ignited by Fire</span>
            <span>United in Purpose</span>
          </div>
        </div>

        <div
          style={{
            width: 452,
            height: 452,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 226,
            boxShadow: "0 0 80px rgba(245, 120, 40, 0.35)",
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt=""
            width={452}
            height={452}
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
