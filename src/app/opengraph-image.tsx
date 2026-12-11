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
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "white",
        color: "#191916",
        padding: 66,
        fontFamily: "Geist",
        fontWeight: 700,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 28, marginBottom: 46, color: "#c1390a" }}>muhamedadil.com</span>
        <span style={{ fontSize: 106, letterSpacing: -6, lineHeight: 1 }}>Muhamed</span>
        <span style={{ fontSize: 106, letterSpacing: -6, lineHeight: 1 }}>Adil.</span>
        <span style={{ fontSize: 36, marginTop: 42 }}>{site.role}</span>
      </div>
      <img src={"data:image/png;base64," + portrait} width={540} height={432} alt="" />
    </div>,
    { ...size, fonts: [{ name: "Geist", data: font, weight: 700 }] },
  );
}
