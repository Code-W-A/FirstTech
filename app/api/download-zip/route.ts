import { NextRequest, NextResponse } from "next/server";
import JSZip from "jszip";

export const runtime = "edge";   // nu mai depinzi de fs

export async function GET(req: NextRequest) {
  const folder = req.nextUrl.searchParams.get("folder");
  if (!folder) return new NextResponse("Missing folder param", { status: 400 });

  const baseURL =
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`        // build & prod
      : "http://localhost:3000";                  // dev

  const res = await fetch(`${baseURL}/documents-index.json`);
  if (!res.ok) return new NextResponse("Index not found", { status: 404 });

  /** Ex.:  { "<folder>": ["a.pdf","b.pdf", …] }  */
  const index: Record<string, string[]> = await res.json();
  const files = index[folder];
  if (!files) return new NextResponse("Folder not found", { status: 404 });

  const zip = new JSZip();
  await Promise.all(
    files.map(async (name) => {
      const pdfRes = await fetch(`${baseURL}/documents/${folder}/${name}`);
      if (pdfRes.ok) {
        zip.file(name, await pdfRes.arrayBuffer());
      }
    }),
  );

  const content = await zip.generateAsync({
    type: "uint8array",
    compression: "DEFLATE",
  });

  return new NextResponse(content, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${folder}.zip"`,
    },
  });
}
