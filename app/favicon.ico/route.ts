import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { STUDIO_LOGO } from "@/lib/products";

export const dynamic = "force-static";

export async function GET() {
  const logo = await readFile(join(process.cwd(), "public", STUDIO_LOGO));
  return new Response(new Uint8Array(logo), {
    headers: {
      "Content-Type": "image/x-icon",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
