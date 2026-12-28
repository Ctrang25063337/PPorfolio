import React, { useEffect, useState } from 'react';
import DOMPurify from 'dompurify';
import mammoth from 'mammoth';
import { Download, FileText, Loader2, X } from 'lucide-react';
import { AttachedFile } from '../types';

interface FilePreviewModalProps {
  file: AttachedFile | null;
  onClose: () => void;
}

function dataUrlToArrayBuffer(dataUrl: string): ArrayBuffer {
  const base64 = dataUrl.split(',')[1] || '';
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function dataUrlToText(dataUrl: string): string {
  const base64 = dataUrl.split(',')[1] || '';
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8').decode(bytes);
}

/**
 * In-browser document reader supporting .docx (rendered via mammoth + DOMPurify),
 * .pdf (inline iframe), .txt (UTF-8 text), and images without requiring download.
 */
export const FilePreviewModal: React.FC<FilePreviewModalProps> = ({ file, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [docxHtml, setDocxHtml] = useState<string | null>(null);
  const [textContent, setTextContent] = useState<string | null>(null);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!file) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [file, onClose]);

  useEffect(() => {
    let createdBlobUrl: string | null = null;
    let cancelled = false;

    setDocxHtml(null);
    setTextContent(null);
    setPdfBlobUrl(null);
    setErrorMsg(null);

    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const isDocx =
      lowerName.endsWith('.docx') ||
      file.type ===
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    const isLegacyDoc =
      lowerName.endsWith('.doc') && !isDocx;
    const isPdf = lowerName.endsWith('.pdf') || file.type === 'application/pdf';
    const isTxt = lowerName.endsWith('.txt') || file.type.startsWith('text/plain');
    const isImage = file.type.startsWith('image/');

    if (isImage) {
      return;
    }

    if (isPdf) {
      try {
        const buffer = dataUrlToArrayBuffer(file.dataUrl);
        const blob = new Blob([buffer], { type: 'application/pdf' });
        createdBlobUrl = URL.createObjectURL(blob);
        setPdfBlobUrl(createdBlobUrl);
      } catch {
        setErrorMsg('Không thể hiển thị tệp PDF này trực tiếp.');
      }
      return () => {
        if (createdBlobUrl) URL.revokeObjectURL(createdBlobUrl);
      };
    }

    if (isTxt) {
      try {
        setTextContent(dataUrlToText(file.dataUrl));
      } catch {
        setErrorMsg('Không thể đọc nội dung tệp văn bản này.');
      }
      return;
    }

    if (isDocx) {
      setLoading(true);
      try {
        const arrayBuffer = dataUrlToArrayBuffer(file.dataUrl);
        mammoth
          .convertToHtml({ arrayBuffer })
          .then((result) => {
            if (cancelled) return;
            const clean = DOMPurify.sanitize(result.value, {
              USE_PROFILES: { html: true },
            });
            setDocxHtml(clean);
            setLoading(false);
          })
          .catch(() => {
            if (cancelled) return;
            setErrorMsg(
              'Không thể đọc định dạng Word này trực tiếp. Bạn có thể tải tệp về hoặc lưu lại dưới dạng .docx chuẩn.'
            );
            setLoading(false);
          });
      } catch {
        setErrorMsg('Tệp Word không hợp lệ hoặc bị lỗi dữ liệu.');
        setLoading(false);
      }
      return () => {
        cancelled = true;
      };
    }

    if (isLegacyDoc) {
      setErrorMsg(
        'Định dạng Word cũ (.doc) chưa thể xem trực tiếp trên trình duyệt. Hãy lưu file sang .docx hoặc .pdf để người xem đọc ngay tại đây nhé.'
      );
      return;
    }

    setErrorMsg('Định dạng tệp này chưa hỗ trợ xem trực tiếp. Bạn có thể nhấn Tải về để mở.');
    return () => {
      cancelled = true;
      if (createdBlobUrl) URL.revokeObjectURL(createdBlobUrl);
    };
  }, [file]);

  if (!file) return null;

  const isImage = file.type.startsWith('image/');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0E1A22]/75 backdrop-blur-sm no-print"
      role="dialog"
      aria-modal="true"
      aria-label={`Xem trực tiếp ${file.name}`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[920px] h-[88vh] flex flex-col rounded-[12px] overflow-hidden
          border border-[#CBD6CD] dark:border-[#2A434C]
          bg-[#FAF8F2] dark:bg-[#14232B]
          shadow-[0_32px_80px_-20px_rgba(0,0,0,0.6)]"
      >
        <div className="h-1.5 w-full sticker-rainbow-bar shrink-0" aria-hidden="true" />

        {/* Header bar */}
        <div className="px-5 py-3.5 border-b border-[#CBD6CD] dark:border-[#2A434C] flex items-center justify-between gap-4 bg-[#F1F5EE]/95 dark:bg-[#1B2E36]/95 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-[8px] bg-[#2D7D6D]/14 text-[#2D7D6D] dark:bg-[#5BB8A2]/20 dark:text-[#5BB8A2] inline-flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h3
                className="text-sm font-semibold text-[#20302B] dark:text-[#F2EFE6] truncate"
                title={file.name}
              >
                {file.name}
              </h3>
              <p className="text-[11px] text-[#4E645D] dark:text-[#9FB5AE]">
                Xem trực tiếp trên trình duyệt · Thêm ngày {file.addedAt}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={file.dataUrl}
              download={file.name}
              className="stamp-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px]
                border border-[#CBD6CD] dark:border-[#2A434C] bg-[#FAF8F2] dark:bg-[#14232B]
                text-xs font-medium text-[#20302B] dark:text-[#F2EFE6]
                hover:border-[#2D7D6D] dark:hover:border-[#5BB8A2]"
            >
              <Download className="w-3.5 h-3.5 text-[#2D7D6D] dark:text-[#5BB8A2]" />
              <span className="hidden sm:inline">Tải về</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng khung xem tài liệu"
              className="w-8 h-8 rounded-[6px] inline-flex items-center justify-center
                border border-[#CBD6CD] dark:border-[#2A434C] text-[#20302B] dark:text-[#F2EFE6]
                hover:border-[#C6433A] hover:text-[#C6433A] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewer body */}
        <div className="flex-1 overflow-y-auto bg-[#F7F5F0] dark:bg-[#0E1A22] p-4 sm:p-8">
          {loading && (
            <div className="h-full flex flex-col items-center justify-center gap-3 text-[#4E645D] dark:text-[#9FB5AE]">
              <Loader2 className="w-6 h-6 animate-spin text-[#2D7D6D] dark:text-[#5BB8A2]" />
              <p className="text-sm">Đang mở tài liệu Word...</p>
            </div>
          )}

          {!loading && errorMsg && (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto gap-4">
              <p className="text-sm leading-relaxed text-[#4E645D] dark:text-[#9FB5AE]">
                {errorMsg}
              </p>
              <a
                href={file.dataUrl}
                download={file.name}
                className="stamp-press inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[#2D7D6D] dark:bg-[#5BB8A2] text-[#FAF8F2] dark:text-[#0E1A22] text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Tải tệp về máy</span>
              </a>
            </div>
          )}

          {!loading && !errorMsg && isImage && (
            <div className="h-full flex items-center justify-center">
              <img
                src={file.dataUrl}
                alt={file.name}
                className="max-h-full max-w-full object-contain rounded-[8px] shadow-md"
              />
            </div>
          )}

          {!loading && !errorMsg && pdfBlobUrl && (
            <iframe
              src={pdfBlobUrl}
              title={file.name}
              className="w-full h-full min-h-[500px] rounded-[8px] border border-[#CBD6CD] dark:border-[#2A434C] bg-white"
            />
          )}

          {!loading && !errorMsg && textContent !== null && (
            <pre className="max-w-[780px] mx-auto rounded-[8px] border border-[#CBD6CD] dark:border-[#2A434C] bg-[#FAF8F2] dark:bg-[#14232B] p-6 text-sm leading-relaxed text-[#20302B] dark:text-[#F2EFE6] whitespace-pre-wrap font-sans">
              {textContent}
            </pre>
          )}

          {!loading && !errorMsg && docxHtml !== null && (
            <div
              className="docx-preview max-w-[760px] mx-auto rounded-[8px] border border-[#CBD6CD] dark:border-[#2A434C] bg-white dark:bg-[#14232B] shadow-sm px-6 sm:px-10 py-8 text-[#20302B] dark:text-[#F2EFE6] text-[14.5px] leading-[1.78]
                [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mb-3 [&_h1]:mt-4
                [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mb-2.5 [&_h2]:mt-5
                [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mb-2 [&_h3]:mt-4
                [&_p]:mb-3
                [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-3 [&_ul]:space-y-1
                [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-3 [&_ol]:space-y-1
                [&_table]:w-full [&_table]:border-collapse [&_table]:my-4 [&_table]:text-sm
                [&_th]:border [&_th]:border-[#CBD6CD] [&_th]:bg-[#F1F5EE] dark:[&_th]:bg-[#1B2E36] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold
                [&_td]:border [&_td]:border-[#CBD6CD] dark:[&_td]:border-[#2A434C] [&_td]:px-3 [&_td]:py-2
                [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-[4px] [&_img]:my-3"
              dangerouslySetInnerHTML={{ __html: docxHtml }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
