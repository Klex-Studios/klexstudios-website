import { isProductKey, productKeys, products } from "@/lib/products";
﻿/* eslint-disable @next/next/no-img-element -- ImageResponse renders embedded assets through Satori. */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return productKeys.map(product => ({ product }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ product: string }> }) {
  const { product } = await params;
  if (!isProductKey(product)) return new Response(null, { status: 404 });

  const app = products[product];
  const root = join(process.cwd(), "public");
  const logo = await readFile(join(root, app.logo), "base64");

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#080e18", color: "white", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 650, padding: "64px 76px" }}>
        <img src={"data:image/png;base64," + logo} width={98} height={98} alt="" />
        <div style={{ display: "flex", fontSize: 106, lineHeight: 1.15, letterSpacing: -6, fontWeight: 700, marginTop: 16 }}>{app.name}</div>
        <div style={{ display: "flex", color: app.previewAccent, fontSize: 38, marginTop: 10 }}>{app.previewCategory}</div>
        <div style={{ display: "flex", color: "#b9c9dc", fontSize: 26, marginTop: 55 }}>Klex Studios</div>
      </div>
      <div style={{ display: "flex", width: 550, justifyContent: "center", alignItems: "center",
        background: "radial-gradient(ellipse at 48% 50%, #253449, #0d1523 72%)" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: 380, height: 380,
          border: "2px solid " + app.previewAccent, borderRadius: "50%", boxShadow: "0 0 70px " + app.previewAccent + "75",
          background: "linear-gradient(145deg, #25344d, #07101f 65%)" }}>
          <img src={"data:image/png;base64," + logo} width={280} height={280} alt="" />
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
