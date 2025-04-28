// components/DocumentDownloadCard.tsx
"use client";

import React, { useEffect, useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, FileText } from "lucide-react";

export interface DocumentDownloadCardProps {
  title: string;
  folder: string;          // relative to /documents
  extension?: string;      // for single file variant
  typeLabel?: string;
  downloadLabel?: string;
  fileName?: string;       // single PDF name
  zipAll?: boolean;        // if true -> show accordion list instead of zip download
}

const DocumentDownloadCard: React.FC<DocumentDownloadCardProps> = ({
  title,
  folder,
  extension = "pdf",
  typeLabel = "PDF Document",
  downloadLabel = "Descarcă",
  fileName,
  zipAll = false,
}) => {
  /**
   * For the old behaviour (single file) we still build a direct link.
   * When `zipAll` is true we fetch the file list from `/documents-index.json`
   *   and render it in an accordion.
   */
  const [files, setFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const filePath = `/documents/${folder}/${encodeURIComponent(fileName ?? "")}`;

  // Fetch list of PDFs for accordion view
  useEffect(() => {
    if (!zipAll) return;
    const fetchList = async () => {
      try {
        setLoading(true);
        const res = await fetch("/documents-index.json", { cache: "force-cache" });
        if (!res.ok) throw new Error("Index not found");
        const index: Record<string, string[]> = await res.json();
        const cleanKey = folder.replace(/\/+$/, "");
        setFiles(index[cleanKey] ?? []);
      } catch (err) {
        console.error(err);
        setFiles([]);
      } finally {
        setLoading(false);
      }
    };
    fetchList();
  }, [folder, zipAll]);

  if (zipAll) {
    return (
      <div className="mt-2 p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
        <Accordion.Root type="single" collapsible>
          <Accordion.Item value="docs">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <FileText className="h-10 w-10 text-red-500 mr-3" />
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="text-sm text-gray-500">{files.length} fișiere PDF</p>
                </div>
              </div>
              <Accordion.Trigger className="flex items-center p-2 rounded-md hover:bg-gray-100 transition-colors">
                <ChevronDown className="h-5 w-5" />
              </Accordion.Trigger>
            </div>
            <Accordion.Content className="pt-4">
              {loading && <p className="text-sm text-gray-500">Se încarcă...</p>}
              {!loading && files.length === 0 && (
                <p className="text-sm text-gray-500">Nu există fișiere în acest folder.</p>
              )}
              {!loading && files.length > 0 && (
                <ul className="space-y-2">
                  {files.map((name) => (
                    <li key={name} className="flex items-center justify-between">
                      <div className="flex items-center flex-start">
                                     <FileText className="h-3 w-3 text-black-500 mr-3" />

                      <span>{name}</span>
                      </div>
                      <a
                        href={`/documents/${folder}/${encodeURIComponent(name)}`}
                        download
                        className="text-primary hover:underline"
                      >
                        {downloadLabel}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
      </div>
    );
  }

  // Single file variant (unchanged)
  return (
    <div className="mt-2 p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <FileText className="h-10 w-10 text-red-500 mr-3" />
          <div>
            <p className="font-medium">{title}</p>
            <p className="text-sm text-gray-500">• {typeLabel}</p>
          </div>
        </div>
        <a
          href={filePath}
          download={fileName}
          className="flex items-center px-3 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
        >
          <ChevronDown className="h-4 w-4 mr-2" />
          {downloadLabel}
        </a>
      </div>
    </div>
  );
};

export default DocumentDownloadCard;
