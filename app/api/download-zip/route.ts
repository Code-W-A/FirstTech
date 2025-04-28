import { NextRequest, NextResponse } from "next/server";
import JSZip from "jszip";

export const runtime = "edge";   // nu mai depinzi de fs

export async function GET(req: NextRequest) {
  const folder = req.nextUrl.searchParams.get("folder")?.replace(/\/$/, ""); // fără / final
  if (!folder) return new NextResponse("Missing folder param", { status: 400 });

  // origin = https://site.vercel.app sau http://localhost:3000
  const origin = req.nextUrl.origin;

  const res = await fetch(`${origin}/documents-index.json`, { cache: "no-store" });
  if (!res.ok) return new NextResponse("Index not found", { status: 404 });

  const index: Record<string, string[]> = await res.json();
  const files = index[folder];
  if (!files?.length) return new NextResponse("Folder not found", { status: 404 });

  const zip = new JSZip();
  await Promise.all(
    files.map(async (name) => {
      const pdf = await fetch(`${origin}/documents/${folder}/${encodeURIComponent(name)}`);
      if (pdf.ok) zip.file(name, await pdf.arrayBuffer());
    }),
  );

  const content = await zip.generateAsync({ type: "uint8array", compression: "DEFLATE" });

  return new NextResponse(content, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${folder.split("/").pop()}.zip"`,
    },
  });
}
