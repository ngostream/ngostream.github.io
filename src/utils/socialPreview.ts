import { readFileSync } from "node:fs";
import satori from "satori";
import sharp from "sharp";
import { fontData, experimental_getFontFileURL } from "astro:assets";
import { getFontPathByWeight } from "@/utils/getFontPathByWeight";

const mark = readFileSync("public/favicon.svg").toString("base64");

export async function socialPreview(url: URL, title: string, subtitle: string) {
  const fonts = fontData["--font-google-sans-code"];
  const regularFontPath = getFontPathByWeight(fonts, 400);
  const boldFontPath = getFontPathByWeight(fonts, 700);

  if (regularFontPath === undefined || boldFontPath === undefined) {
    throw new Error("Cannot find the font path.");
  }

  const [regularData, boldData] = await Promise.all([
    fetch(experimental_getFontFileURL(regularFontPath, url)).then(res =>
      res.arrayBuffer()
    ),
    fetch(experimental_getFontFileURL(boldFontPath, url)).then(res =>
      res.arrayBuffer()
    ),
  ]);

  const size = title.length <= 16 ? 102 : title.length <= 44 ? 72 : 54;
  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          padding: "74px 90px 74px 114px",
          background: "#faf9f5",
          color: "#233d60",
          fontFamily: "Google Sans Code",
          borderLeft: "18px solid #233d60",
        },
        children: [
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                left: 12,
                top: 0,
                height: "100%",
                width: 4,
                background: "#a63f37",
              },
            },
          },
          {
            type: "img",
            props: {
              src: `data:image/svg+xml;base64,${mark}`,
              width: 78,
              height: 78,
            },
          },
          {
            type: "div",
            props: {
              style: {
                marginTop: "auto",
                fontSize: size,
                fontWeight: 700,
                letterSpacing: "-0.045em",
                lineHeight: 1.12,
                lineClamp: 4,
                overflow: "hidden",
                wordBreak: "break-word",
              },
              children: title,
            },
          },
          {
            type: "div",
            props: {
              style: { marginTop: 24, fontSize: 30, color: "#50565e" },
              children: subtitle,
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: [
        {
          name: "Google Sans Code",
          data: regularData,
          weight: 400,
          style: "normal",
        },
        {
          name: "Google Sans Code",
          data: boldData,
          weight: 700,
          style: "normal",
        },
      ],
    }
  );

  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(pngBuffer), {
    headers: { "Content-Type": "image/png" },
  });
}
