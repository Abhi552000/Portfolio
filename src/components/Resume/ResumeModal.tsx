"use client";

import React, { useEffect } from "react";
import { X, Download, FileText, ExternalLink, FileType } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pdfUrl = PERSONAL_INFO.resumePdf || "/Abhishek_Kumar_Singh_Resume.pdf";
  const docxUrl = PERSONAL_INFO.resumeDocx || "/Abhishek_Kumar_Singh_Resume.docx";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-900/45 backdrop-blur-xs overflow-hidden"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#f4f7fb] border border-slate-300 rounded-2xl max-w-5xl w-[96vw] sm:w-[92vw] h-[84dvh] sm:h-[90vh] max-h-[94vh] flex flex-col overflow-hidden shadow-2xl text-slate-800"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#e7edf4] border-b border-slate-300 gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#f4f7fb] border border-slate-300 text-[#1e3a5f]">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-slate-900">
                {PERSONAL_INFO.name} — Resume
              </h3>
              <p className="text-xs text-slate-500">PDF &amp; Word (.docx)</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap justify-end">
            <a
              href={pdfUrl}
              download="Abhishek_Kumar_Singh_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1e3a5f] hover:bg-[#162c49] text-[#f4f7fb] font-medium text-xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>PDF</span>
            </a>

            <a
              href={docxUrl}
              download="Abhishek_Kumar_Singh_Resume.docx"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f4f7fb] hover:bg-slate-200 text-slate-800 border border-slate-300 font-medium text-xs transition-colors"
            >
              <FileType className="w-3.5 h-3.5 text-[#1e3a5f]" />
              <span>Word (.docx)</span>
            </a>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#f4f7fb] border border-slate-300 text-slate-700 hover:text-slate-900 hover:bg-slate-200 transition-colors"
              title="Open PDF in new tab"
              aria-label="Open in new tab"
            >
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-[#f4f7fb] hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-300 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 w-full min-h-0 bg-[#dce4ef] overflow-hidden flex flex-col">
          <iframe
            src={`${pdfUrl}#toolbar=1&navpanes=0`}
            className="w-full h-full min-h-0 flex-1 border-0 bg-[#dce4ef]"
            title="Abhishek Kumar Singh Resume PDF"
          />
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-[#e7edf4] border-t border-slate-300 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span>Direct downloads:</span>
            <a
              href={pdfUrl}
              download="Abhishek_Kumar_Singh_Resume.pdf"
              className="text-[#0f766e] hover:underline font-mono"
            >
              PDF
            </a>
            <span>·</span>
            <a
              href={docxUrl}
              download="Abhishek_Kumar_Singh_Resume.docx"
              className="text-[#0f766e] hover:underline font-mono"
            >
              DOCX
            </a>
          </div>
          <div className="font-mono">{PERSONAL_INFO.email}</div>
        </div>
      </div>
    </div>
  );
};
