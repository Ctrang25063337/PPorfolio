import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ProfileData } from '../types';
import { BmoIcon } from './AmbientMotion';
import { VnuLogos } from './VnuLogos';
import { StickerBadge, TwinkleStar } from './StickerBadge';

interface CoverPageProps {
  profile: ProfileData;
  onFlipOpen: () => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({ profile, onFlipOpen }) => {
  const [flipping, setFlipping] = useState(false);

  const handleOpen = () => {
    if (flipping) return;
    setFlipping(true);
    window.setTimeout(() => {
      onFlipOpen();
    }, 620);
  };

  return (
    <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-8 py-8 md:py-12 min-h-[calc(100vh-64px)]">
      {/* Collector's edition split hardcover book resting before the Tree House horizon */}
      <div
        className={`w-full max-w-[960px] rounded-[12px] overflow-hidden grid grid-cols-1 md:grid-cols-12
          border border-[#CBD6CD] dark:border-[#2A434C]
          bg-[#FAF8F2]/94 dark:bg-[#14232B]/93 backdrop-blur-md
          shadow-[0_32px_70px_-28px_rgba(32,48,43,0.34)] dark:shadow-[0_34px_80px_-24px_rgba(0,0,0,0.75)]
          animate-ink-in ${flipping ? 'animate-cover-flip' : ''}`}
      >
        {/* Left Art Plate — User's Adventure Time ensemble illustration framed with cream mat */}
        <div
          className="hidden md:flex md:col-span-5 flex-col justify-between p-5 lg:p-6 relative
            bg-[#F1F5EE]/95 dark:bg-[#1B2E36]/95 border-r border-[#CBD6CD] dark:border-[#2A434C]"
        >
          <div className="relative flex-1 rounded-[8px] overflow-hidden border border-[#CBD6CD] dark:border-[#2A434C] shadow-inner bg-[#FAF8F2] dark:bg-[#0E1A22]">
            <img
              src="/assets/aistudio/IMG_4191_7ad6ddc5.JPG"
              alt="Minh họa Adventure Time"
              className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#20302B]/45 via-transparent to-transparent" />
          </div>

          <div className="pt-4 flex items-center justify-between gap-2 text-[11px] text-[#4E645D] dark:text-[#9FB5AE]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <BmoIcon className="w-4 h-4 text-[#2D7D6D] dark:text-[#5BB8A2]" />
              <span>Adventure time</span>
            </span>
            <span className="tabular-nums opacity-80">{profile.courseCode} · 2026</span>
          </div>
        </div>

        {/* Right Title Plate — Official VNU/VNU-IDT Logos + Student Details + Flip-Open CTA */}
        <div className="md:col-span-7 px-7 sm:px-10 lg:px-12 py-10 md:py-12 flex flex-col justify-center text-center relative">
          {/* Colorful pastel rainbow top accent inspired by uploaded sticker sheets */}
          <div className="absolute inset-x-0 top-0 h-1.5 sticker-rainbow-bar" aria-hidden="true" />

          {/* Corner stickers on the cover title card */}
          <div className="hidden sm:block absolute top-4 left-5 pointer-events-none">
            <StickerBadge name="finn_pastel" className="w-12 h-12" tilt={-10} />
          </div>
          <div className="hidden sm:block absolute top-4 right-5 pointer-events-none">
            <StickerBadge name="lsp_pastel" className="w-12 h-12" tilt={9} />
          </div>

          {/* Subtle top pennant stripe evoking the Tree House crimson flag */}
          <div
            aria-hidden="true"
            className="mx-auto mb-5 flex items-center gap-2.5 text-[#C98F24] dark:text-[#EAB349]"
          >
            <span className="h-[1px] w-8 bg-current opacity-55" />
            <TwinkleStar color="#F7C948" className="w-4 h-4" />
            <TwinkleStar color="#F38FB2" className="w-3 h-3" />
            <TwinkleStar color="#4CC6B5" className="w-4 h-4" />
            <span className="h-[1px] w-8 bg-current opacity-55" />
          </div>

          <div className="mt-1 space-y-0.5">
            <p className="text-xs sm:text-[12.5px] font-semibold tracking-[0.12em] uppercase text-[#20302B] dark:text-[#F2EFE6]">
              Đại học Quốc gia Hà Nội
            </p>
            <p className="text-xs sm:text-[12.5px] font-semibold tracking-[0.1em] uppercase text-[#2D7D6D] dark:text-[#5BB8A2]">
              Viện Đào tạo số và Khảo thí
            </p>
          </div>

          <div className="mt-5 mb-4 flex justify-center">
            <VnuLogos compact />
          </div>

          <h1 className="font-display italic font-semibold text-[clamp(2.6rem,6vw,4rem)] leading-[1.06] tracking-tight text-[#20302B] dark:text-[#F2EFE6]">
            Digital Portfolio
          </h1>

          <p className="mt-2.5 font-display italic text-lg sm:text-[21px] text-[#C6433A] dark:text-[#EAB349]">
            {profile.courseName}
          </p>

          {/* Compact artwork strip for mobile only */}
          <div className="md:hidden mt-5 rounded-[6px] overflow-hidden border border-[#CBD6CD] dark:border-[#2A434C] aspect-[16/7]">
            <img
              src="/assets/aistudio/treehouse_landscape.jpg"
              alt="Toàn cảnh Nhà Cây Adventure Time"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Clean Student Metadata Card */}
          <div
            className="mt-7 rounded-[6px] border border-[#CBD6CD] dark:border-[#2A434C]
              bg-[#F1F5EE]/85 dark:bg-[#1B2E36]/75 px-5 py-4 text-left space-y-2 text-[13px] sm:text-sm"
          >
            <p className="text-[#4E645D] dark:text-[#9FB5AE]">
              <span className="font-semibold text-[#20302B] dark:text-[#F2EFE6]">Sinh viên:</span>{' '}
              <span className="text-[#20302B] dark:text-[#F2EFE6]">{profile.name}</span>
              <span className="mx-2 opacity-50">·</span>
              <span className="font-semibold text-[#20302B] dark:text-[#F2EFE6]">MSSV</span>{' '}
              <span className="tabular-nums text-[#20302B] dark:text-[#F2EFE6]">{profile.studentId}</span>
            </p>
            <p className="text-[#4E645D] dark:text-[#9FB5AE]">
              <span className="font-semibold text-[#20302B] dark:text-[#F2EFE6]">Đơn vị đào tạo:</span>{' '}
              <span className="text-[#20302B] dark:text-[#F2EFE6]">{profile.universityShort}</span>
            </p>
            <p className="text-[#4E645D] dark:text-[#9FB5AE]">
              <span className="font-semibold text-[#20302B] dark:text-[#F2EFE6]">Học phần:</span>{' '}
              <span className="tabular-nums text-[#20302B] dark:text-[#F2EFE6]">{profile.courseCode}</span>
              <span className="mx-2 opacity-50">·</span>
              <span className="font-semibold text-[#20302B] dark:text-[#F2EFE6]">Mã lớp</span>{' '}
              <span className="tabular-nums text-[#20302B] dark:text-[#F2EFE6]">{profile.classCode}</span>
            </p>
          </div>

          {/* Flip-open primary button styled after the crimson Tree House flag */}
          <div className="mt-7">
            <button
              type="button"
              onClick={handleOpen}
              className="stamp-press group w-full inline-flex items-center justify-center gap-2.5
                px-7 py-3.5 rounded-[6px] bg-[#C6433A] dark:bg-[#E05C4F] text-[#FAF8F2]
                hover:bg-[#A8332B] dark:hover:bg-[#EB7165]
                text-sm sm:text-[15px] font-medium tracking-wide cursor-pointer
                shadow-[0_14px_28px_-12px_rgba(198,67,58,0.55)] dark:shadow-[0_14px_28px_-12px_rgba(224,92,79,0.55)]
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6433A]"
            >
              <span>Lật mở Portfolio</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
