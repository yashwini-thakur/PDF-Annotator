"use client";

import { Document, Page, pdfjs } from "react-pdf";
import { useState } from "react";

interface Props {
  file: File | null;
}

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

export default function PDFViewer({ file }: Props) {
  const [numPages, setNumPages] = useState<number>(0);

  return (
    <div>
      <Document
        file={file || "/sample.pdf"} // fallback
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        onLoadError={(error) => {
          console.error("PDF load error:", error);
          alert("Failed to load PDF. Please upload a valid file.");
        }}
      >
        <Page pageNumber={1} width={600} />
      </Document>
    </div>
  );
}
