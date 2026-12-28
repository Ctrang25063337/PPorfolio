import React from 'react';
import { ArrowDownToLine, Moon, Sun } from 'lucide-react';

interface FloatingUtilitiesProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const FloatingUtilities: React.FC<FloatingUtilitiesProps> = ({
  isDark,
  onToggleTheme,
}) => {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 no-print">
      <button
        type="button"
        onClick={() => window.print()}
        title="Xuất PDF để nộp LMS"
        aria-label="In hoặc lưu PDF"
        className="stamp-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full
          border border-[#CBD6CD] dark:border-[#2A434C]
          bg-[#FAF8F2]/94 dark:bg-[#1B2E36]/94 text-[#20302B] dark:text-[#F2EFE6]
          hover:border-[#C6433A] dark:hover:border-[#EAB349]
          shadow-[0_10px_24px_-12px_rgba(32,48,43,0.3)] dark:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.7)]
          text-xs font-semibold tracking-wide cursor-pointer backdrop-blur-sm"
      >
        <ArrowDownToLine className="w-3.5 h-3.5 text-[#2D7D6D] dark:text-[#5BB8A2]" />
        <span>PDF</span>
      </button>

      <button
        type="button"
        onClick={onToggleTheme}
        title={isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
        aria-label={isDark ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối'}
        className="stamp-press w-11 h-11 rounded-full flex items-center justify-center
          bg-[#C6433A] dark:bg-[#E05C4F] text-[#FAF8F2]
          hover:bg-[#A8332B] dark:hover:bg-[#EB7165]
          shadow-[0_12px_26px_-10px_rgba(198,67,58,0.58)] dark:shadow-[0_12px_26px_-10px_rgba(224,92,79,0.58)]
          cursor-pointer"
      >
        {isDark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
      </button>
    </div>
  );
};
