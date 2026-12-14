import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.name + " — " + site.role;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const font = await readFile(
    join(process.cwd(), "node_modules/@fontsource/geist/files/geist-latin-700-normal.woff"),
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "space-between",
        background: "white",
        color: "#131921",
        padding: 88,
        fontFamily: "Geist",
        fontWeight: 700,
      }}
    >
      <div style={{ fontSize: 36, color: "#245ae8" }}>&gt;_</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 124, letterSpacing: -6, lineHeight: 1.1 }}>{site.name}</span>
        <span style={{ fontSize: 64, color: "#245ae8", letterSpacing: -3 }}>{site.role}</span>
      </div>
      <span style={{ fontSize: 30, color: "#545f72" }}>muhamedadil.com</span>
    </div>,
    { ...size, fonts: [{ name: "Geist", data: font, weight: 700 }] },
  );
}
