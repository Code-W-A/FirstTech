// components/DocumentDownloadCard.tsx
"use client";

import { Download, FileText } from "lucide-react";
import React, { useState } from "react";

export interface DocumentDownloadCardProps {
  title: string;
  folder: string;          // relativ la /documents
  extension?: string;      // pt. single file
  typeLabel?: string;
  downloadLabel?: string;
  fileName?: string;       // nume PDF singular
  zipAll?: boolean;        // dacă e true -> descarcă toate PDF-urile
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
  const [loading, setLoading] = useState(false);
  const filePath = `/documents/${folder}/${encodeURIComponent(fileName ?? "")}`;

  const handleZipDownload = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/download-zip?folder=${encodeURIComponent(folder)}`);
      if (!res.ok) throw new Error("Eroare la descărcare");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${title}.zip`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-2 p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <FileText className="h-10 w-10 text-red-500 mr-3" />
          <div>
            <p className="font-medium">{title}</p>
            <p className="text-sm text-gray-500">• {zipAll ? "ZIP archive" : typeLabel}</p>
          </div>
        </div>

        {zipAll ? (
          <button
            onClick={handleZipDownload}
            disabled={loading}
            className="flex items-center px-3 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors disabled:opacity-60"
          >
            <Download className="h-4 w-4 mr-2" />
            {loading ? "Se pregătește..." : downloadLabel}
          </button>
        ) : (
          <a
            href={filePath}
            download={fileName}
            className="flex items-center px-3 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
          >
            <Download className="h-4 w-4 mr-2" />
            {downloadLabel}
          </a>
        )}
      </div>
    </div>
  );
};

export default DocumentDownloadCard;
