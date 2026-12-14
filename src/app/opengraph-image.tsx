import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.name + " — " + site.role;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [font, portrait] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/@fontsource/geist/files/geist-latin-700-normal.woff")),
    readFile(join(process.cwd(), "src/assets/studio.png"), "base64"),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 90,
        background: "#fcfaf5",
        color: "#191916",
        fontFamily: "Geist",
        fontWeight: 700,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 34, letterSpacing: -1 }}>
        <div
          style={{
            display: "flex",
            width: 98,
            height: 98,
            overflow: "hidden",
            borderRadius: 49,
            marginRight: 24,
          }}
        >
          <img
            src={"data:image/png;base64," + portrait}
            width={191}
            height={153}
            style={{ marginLeft: -49 }}
            alt=""
          />
        </div>
        muhamedadil.com
      </div>
      <div style={{ display: "flex", fontSize: 132, letterSpacing: -8, marginTop: 42 }}>
        {site.name}
        <span style={{ color: "#fa5422" }}>.</span>
      </div>
      <span style={{ fontSize: 52, color: "#54554f", letterSpacing: -2 }}>{site.role}</span>
    </div>,
    { ...size, fonts: [{ name: "Geist", data: font, weight: 700 }] },
  );
}
