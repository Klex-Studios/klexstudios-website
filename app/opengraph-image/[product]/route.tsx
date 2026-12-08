/* eslint-disable @next/next/no-img-element -- ImageResponse renders embedded assets through Satori. */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const products = {
  noxa: { name: "Noxa", category: "Social Discovery", accent: "#7193ff" },
  reson: { name: "Reson", category: "Dating", accent: "#c399ff" },
  elixa: { name: "Elixa", category: "Party Games", accent: "#69f997" },
} as const;

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(products).map(product => ({ product }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ product: string }> }) {
  const { product } = await params;
  if (!Object.hasOwn(products, product)) return new Response(null, { status: 404 });

  const app = products[product as keyof typeof products];
  const root = join(process.cwd(), "public");
  const logo = await readFile(join(root, "logos", product + "-logo.png"), "base64");

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#080e18", color: "white", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 650, padding: "64px 76px" }}>
        <img src={"data:image/png;base64," + logo} width={98} height={98} alt="" />
        <div style={{ display: "flex", fontSize: 106, lineHeight: 1.15, letterSpacing: -6, fontWeight: 700, marginTop: 16 }}>{app.name}</div>
        <div style={{ display: "flex", color: app.accent, fontSize: 38, marginTop: 10 }}>{app.category}</div>
        <div style={{ display: "flex", color: "#b9c9dc", fontSize: 26, marginTop: 55 }}>Klex Studios</div>
      </div>
      <div style={{ display: "flex", width: 550, justifyContent: "center", alignItems: "center",
        background: "radial-gradient(ellipse at 48% 50%, #253449, #0d1523 72%)" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: 380, height: 380,
          border: "2px solid " + app.accent, borderRadius: "50%", boxShadow: "0 0 70px " + app.accent + "75",
          background: "linear-gradient(145deg, #25344d, #07101f 65%)" }}>
          <img src={"data:image/png;base64," + logo} width={280} height={280} alt="" />
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
