"use client";

import React, { useEffect, useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, FileText } from "lucide-react";

export interface DocumentDownloadCardProps {
  title: string;
  folder: string; // relative to /documents
  extension?: string; // for single file variant
  typeLabel?: string;
  downloadLabel?: string;
  fileName?: string; // single PDF name
  zipAll?: boolean; // if true -> show accordion list instead of zip download
}

/**
 * A responsive download card that gracefully adapts to mobile layouts.
 * – On <640 px it stacks elements vertically with adequate spacing.
 * – From the `sm` breakpoint (ℹ︎ Tailwind default = 640 px) it switches to the
 *   familiar desktop row‑layout.
 */
const DocumentDownloadCard: React.FC<DocumentDownloadCardProps> = ({
  title,
  folder,
  extension = "pdf",
  typeLabel = "PDF Document",
  downloadLabel = "Descarcă",
  fileName,
  zipAll = false,
}) => {
  // ---------- State ----------
  const [files, setFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const filePath = `/documents/${folder}/${encodeURIComponent(fileName ?? "")}`;

  // ---------- Effects ----------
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

  // ---------- Helpers ----------
  const renderFileList = () => (
    <ul className="space-y-2 mt-3 sm:mt-4">
      {files.map((name) => (
        <li
          key={name}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2"
        >
          <div className="flex items-start gap-2 min-w-0">
            <FileText className="h-4 w-4 text-gray-500 shrink-0" />
            <span className="break-words text-sm leading-snug">{name}</span>
          </div>
          <a
            href={`/documents/${folder}/${encodeURIComponent(name)}`}
            download
            className="text-primary hover:underline shrink-0 text-sm"
          >
            {downloadLabel}
          </a>
        </li>
      ))}
    </ul>
  );

  // ---------- Accordion variant (multiple files) ----------
  if (zipAll) {
    return (
      <div className="mt-2 w-full p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
        <Accordion.Root type="single" collapsible>
          <Accordion.Item value="docs">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              {/* Title & meta */}
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                <FileText className="h-8 w-8 sm:h-10 sm:w-10 text-red-500 shrink-0" />
                <div className="min-w-0">
                  <p className="font-medium break-words leading-tight">{title}</p>
                  <p className="text-sm text-gray-500 leading-tight">
                    {files.length} fișiere PDF
                  </p>
                </div>
              </div>

              {/* Trigger */}
              <Accordion.Trigger className="flex items-center justify-center p-2 rounded-md hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:shrink-0">
                <ChevronDown className="h-5 w-5 transition-transform radix-state-open:rotate-180" />
              </Accordion.Trigger>
            </div>
            <Accordion.Content className="radix-state-open:animate-slideDown radix-state-closed:animate-slideUp overflow-hidden">
              {loading && <p className="text-sm text-gray-500 mt-4">Se încarcă...</p>}
              {!loading && files.length === 0 && (
                <p className="text-sm text-gray-500 mt-4">Nu există fișiere în acest folder.</p>
              )}
              {!loading && files.length > 0 && renderFileList()}
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
      </div>
    );
  }

  // ---------- Single file variant ----------
  return (
    <div className="mt-2 w-full p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        {/* Title & meta */}
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <FileText className="h-8 w-8 sm:h-10 sm:w-10 text-red-500 shrink-0" />
          <div className="min-w-0">
            <p className="font-medium break-words leading-tight">{title}</p>
            <p className="text-sm text-gray-500 leading-tight">• {typeLabel}</p>
          </div>
        </div>

        {/* Download button */}
        <a
          href={filePath}
          download={fileName}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-white hover:bg-primary/90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ChevronDown className="h-4 w-4" />
          {downloadLabel}
        </a>
      </div>
    </div>
  );
};

export default DocumentDownloadCard;
