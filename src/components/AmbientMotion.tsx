import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: 'fade-up' | 'unroll';
}

export const ScrollReveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  variant = 'fade-up',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const baseClass = variant === 'unroll' ? 'scroll-unroll' : 'reveal-up';

  return (
    <div
      ref={ref}
      className={`${baseClass} ${visible ? 'is-visible' : ''} ${className}`}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};

const CLOUDS = [
  { top: '9%', width: 150, duration: '58s', delay: '-8s', opacity: 0.55 },
  { top: '22%', width: 110, duration: '74s', delay: '-36s', opacity: 0.4 },
  { top: '38%', width: 170, duration: '66s', delay: '-18s', opacity: 0.35 },
];

const MOTES = [
  { left: '8%', top: '18%', size: 4, duration: '6.5s', delay: '0s' },
  { left: '16%', top: '62%', size: 3.5, duration: '8s', delay: '1.8s' },
  { left: '29%', top: '14%', size: 3, duration: '7.5s', delay: '0.9s' },
  { left: '72%', top: '12%', size: 4, duration: '9s', delay: '2.2s' },
  { left: '84%', top: '44%', size: 3.5, duration: '7s', delay: '1.1s' },
  { left: '92%', top: '22%', size: 3, duration: '8.5s', delay: '3.1s' },
  { left: '90%', top: '78%', size: 4, duration: '7.8s', delay: '2.6s' },
  { left: '12%', top: '84%', size: 3, duration: '9.2s', delay: '1.5s' },
];

/**
 * Full-bleed scenic Land of Ooo Tree House backdrop (from the user's rotated artwork)
 * with subtle sky atmosphere in Light mode, enchanting starlit twilight in Dark mode,
 * drifting hand-drawn cream clouds, and soft firefly/sunlight motes.
 */
export const LandOfOooBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 no-print"
    >
      {/* Upright panoramic Tree House landscape artwork */}
      <img
        src="/assets/aistudio/treehouse_landscape.jpg"
        alt=""
        className="w-full h-full object-cover object-center scale-[1.03]
          opacity-90 dark:opacity-45
          brightness-[1.02] saturate-[0.95]
          dark:brightness-[0.55] dark:contrast-[1.08] dark:saturate-[0.72] dark:hue-rotate-[-12deg]
          transition-all duration-700"
      />

      {/* Soft atmospheric scrim so the folio & typography stay calm and legible */}
      <div
        className="absolute inset-0 transition-colors duration-700
          bg-gradient-to-b from-[#BFE4DC]/38 via-[#FAF8F2]/18 to-[#C3DB8E]/28
          dark:from-[#0B1620]/70 dark:via-[#0E1A22]/58 dark:to-[#0C1919]/82"
      />

      {/* Soft moonlight glow visible in Dark mode */}
      <div
        className="hidden dark:block absolute top-14 right-[14%] w-56 h-56 rounded-full
          bg-[radial-gradient(circle,rgba(234,179,73,0.18)_0%,rgba(234,179,73,0)_72%)] blur-2xl"
      />

      {/* Drifting storybook clouds */}
      {CLOUDS.map((cloud, idx) => (
        <svg
          key={idx}
          viewBox="0 0 180 62"
          fill="none"
          className="ooo-cloud absolute left-0 text-[#FAF8F2] dark:text-[#6B969E]"
          style={{
            top: cloud.top,
            width: `${cloud.width}px`,
            opacity: cloud.opacity,
            animation: `cloudDriftRight ${cloud.duration} linear ${cloud.delay} infinite`,
          }}
        >
          <path
            d="M18 48 H152 C164 48 172 40 168 30 C164 20 152 19 144 24 C140 10 120 4 106 14 C96 4 74 4 64 16 C48 10 30 18 28 32 C18 32 10 40 18 48 Z"
            fill="currentColor"
            stroke="currentColor"
            strokeOpacity="0.15"
            strokeWidth="1"
          />
        </svg>
      ))}

      {/* Subtle floating sunlight pollen (Light) / twinkling fireflies (Dark) */}
      {MOTES.map((mote, idx) => (
        <span
          key={idx}
          className="ooo-mote absolute rounded-full bg-[#F8E2A6] dark:bg-[#F5CE71] shadow-[0_0_10px_rgba(234,179,73,0.5)]"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            animation: `fireflyFloat ${mote.duration} ease-in-out ${mote.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
};

interface EmblemBadgeProps {
  char?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  title?: string;
}

/** Refined crimson pennant/shield monogram inspired by the Tree House roof flag */
export const SealStamp: React.FC<EmblemBadgeProps> = ({
  char = 'T',
  size = 'md',
  className = '',
  title,
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
  }[size];

  return (
    <span
      title={title}
      aria-label={title || `Huy hiệu ${char}`}
      className={`inline-flex items-center justify-center rounded-full font-display italic font-bold select-none stamp-press
        bg-[#C6433A] dark:bg-[#E05C4F] text-[#FAF8F2]
        shadow-[inset_0_0_0_2px_rgba(250,248,242,0.32),0_6px_14px_-6px_rgba(198,67,58,0.5)]
        ${sizeClasses} ${className}`}
    >
      {char}
    </span>
  );
};

/** Minimalist refined BMO-inspired tiny console mark for sidebar Mục lục */
export const BmoIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 28 32"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="3"
      y="2"
      width="22"
      height="28"
      rx="4"
      fill="#2D7D6D"
      className="dark:fill-[#5BB8A2]"
      fillOpacity="0.18"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <rect
      x="6.5"
      y="6"
      width="15"
      height="10.5"
      rx="2"
      fill="#FAF8F2"
      className="dark:fill-[#14232B]"
      stroke="currentColor"
      strokeWidth="1.3"
    />
    <circle cx="11" cy="10.5" r="1" fill="currentColor" />
    <circle cx="17" cy="10.5" r="1" fill="currentColor" />
    <path d="M11.5 13.5 C13 15, 15 15, 16.5 13.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M8.5 22.5 H12.5 M10.5 20.5 V24.5" stroke="#C98F24" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="18" cy="21" r="1.4" fill="#C6433A" />
    <circle cx="16.2" cy="24.3" r="1.2" fill="#2E7EB8" />
  </svg>
);

/**
 * Refined editorial SVG plate for Week 6 ("An toàn và liêm chính học thuật trong môi trường số")
 * styled with the Land of Ooo compass shield & Tree House crest.
 */
export const WeekSixPlate: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden
        bg-gradient-to-br from-[#BFE4DC] via-[#EBF3EA] to-[#D9E8BC]
        dark:from-[#12252E] dark:via-[#182E34] dark:to-[#1F352E] ${className}`}
    >
      <svg
        viewBox="0 0 640 480"
        fill="none"
        className="w-full h-full editorial-frame-media"
        role="img"
        aria-label="Huy hiệu an toàn số và liêm chính học thuật"
      >
        <circle cx="320" cy="240" r="176" stroke="#2D7D6D" strokeOpacity="0.22" strokeWidth="1.2" className="dark:stroke-[#5BB8A2]" />
        <circle cx="320" cy="240" r="134" stroke="#C98F24" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="5 7" className="dark:stroke-[#EAB349]" />
        <circle cx="320" cy="240" r="96" fill="#FAF8F2" fillOpacity="0.72" stroke="#20302B" strokeOpacity="0.16" strokeWidth="1.2" className="dark:fill-[#14232B] dark:stroke-[#9FB5AE]" />

        {/* Minimalist shield emblem */}
        <path
          d="M320 176 L366 196 V238 C366 268 346 292 320 304 C294 292 274 268 274 238 V196 Z"
          fill="#2D7D6D"
          className="dark:fill-[#5BB8A2]"
        />
        <path
          d="M320 186 L356 202 V236 C356 261 340 280 320 291 C300 280 284 261 284 236 V202 Z"
          fill="none"
          stroke="#FAF8F2"
          strokeOpacity="0.6"
          strokeWidth="1.4"
        />
        {/* Golden star inside shield */}
        <path
          d="M320 212 L326 227 L342 228 L330 238 L334 254 L320 245 L306 254 L310 238 L298 228 L314 227 Z"
          fill="#F5CE71"
        />

        {/* Crimson ribbon pennant accent */}
        <path d="M228 240 H260 M380 240 H412" stroke="#C6433A" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" className="dark:stroke-[#E05C4F]" />

        <text
          x="320"
          y="104"
          textAnchor="middle"
          fill="#20302B"
          fillOpacity="0.68"
          fontSize="12"
          letterSpacing="3"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
          className="dark:fill-[#F2EFE6]"
        >
          CHƯƠNG 06 · TỆP 6.4
        </text>
        <text
          x="320"
          y="390"
          textAnchor="middle"
          fill="#20302B"
          fillOpacity="0.72"
          fontSize="15"
          fontStyle="italic"
          fontWeight="600"
          fontFamily="Cormorant Garamond, serif"
          className="dark:fill-[#F2EFE6]"
        >
          An toàn &amp; Liêm chính học thuật
        </text>
      </svg>
    </div>
  );
};
