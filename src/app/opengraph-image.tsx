import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.name + " — " + site.role;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [font, scene] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/@fontsource/geist/files/geist-latin-700-normal.woff")),
    readFile(join(process.cwd(), "src/assets/studio-og.jpg"), "base64"),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#0e1016",
        color: "#faf7f2",
        fontFamily: "Geist",
        fontWeight: 700,
      }}
    >
      <img
        src={"data:image/jpeg;base64," + scene}
        alt=""
        width={945}
        height={630}
        style={{ position: "absolute", right: -130 }}
      />
      <div
        style={{
          display: "flex",
          width: "100%",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: 66,
          backgroundImage: "linear-gradient(90deg, #0e1016 34%, rgba(14,16,22,0) 59%)",
        }}
      >
        <span style={{ fontSize: 44, color: "#ff9859", marginBottom: 44 }}>&gt;_</span>
        <span style={{ fontSize: 90, letterSpacing: -5, lineHeight: 1.1 }}>{site.name}</span>
        <span style={{ fontSize: 42, color: "#ff9859", letterSpacing: -1 }}>{site.role}</span>
        <span style={{ fontSize: 26, color: "#c9c9d4", marginTop: 52 }}>muhamedadil.com</span>
      </div>
    </div>,
    { ...size, fonts: [{ name: "Geist", data: font, weight: 700 }] },
  );
}
