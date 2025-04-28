// app/api/download-zip/route.ts
import { NextRequest, NextResponse } from "next/server";
import JSZip from "jszip";
import path from "path";
import { promises as fs } from "fs";

export const runtime = "nodejs";   // ne asigurăm că avem API-urile Node

export async function GET(req: NextRequest) {
  const folder = req.nextUrl.searchParams.get("folder");
  if (!folder) {
    return new NextResponse("Missing folder param", { status: 400 });
  }

  // absolut la /public/documents/<folder>
  const root = path.join(process.cwd(), "public", "documents", folder);

  try {
    await fs.access(root);
  } catch {
    return new NextResponse("Folder not found", { status: 404 });
  }

  const zip = new JSZip();

  // adaugă recursiv doar .pdf-urile
  const walk = async (dir: string) => {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    await Promise.all(
      entries.map(async (entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          await walk(full);
        } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".pdf")) {
          const data = await fs.readFile(full);
          zip.file(path.relative(root, full), data);
        }
      })
    );
  };

  await walk(root);
  const content = await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });

  return new NextResponse(content, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${path.basename(root)}.zip"`,
    },
  });
}
