import React, { useState } from 'react';
import { motion } from 'motion/react';

export function IslamicStarOrnament({
  className = 'w-5 h-5 text-[#9A7637]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 3L29.5 18.5L45 24L29.5 29.5L24 45L18.5 29.5L3 24L18.5 18.5L24 3Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <rect
        x="13"
        y="13"
        width="22"
        height="22"
        transform="rotate(45 24 24)"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <circle cx="24" cy="24" r="3.2" fill="currentColor" fillOpacity="0.85" />
    </svg>
  );
}

export function OrnamentalDivider({
  light = false,
  className = '',
  animate = true,
}: {
  light?: boolean;
  className?: string;
  animate?: boolean;
}) {
  const lineColor = light ? 'bg-[#D9C38C]/40' : 'bg-[#9A7637]/45';
  const iconColor = light ? 'text-[#D9C38C]' : 'text-[#9A7637]';

  if (!animate) {
    return (
      <div
        className={`flex items-center justify-center gap-3.5 my-5 ${className}`}
        aria-hidden="true"
      >
        <span className={`h-px w-12 sm:w-16 ${lineColor}`} />
        <IslamicStarOrnament className={`w-4 h-4 shrink-0 ${iconColor}`} />
        <span className={`h-px w-12 sm:w-16 ${lineColor}`} />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center gap-3.5 my-5 ${className}`}
      aria-hidden="true"
    >
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`h-px w-12 sm:w-16 origin-right ${lineColor}`}
      />
      <motion.div
        initial={{ scale: 0.4, rotate: -45, opacity: 0 }}
        whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <IslamicStarOrnament className={`w-4 h-4 shrink-0 ${iconColor}`} />
      </motion.div>
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`h-px w-12 sm:w-16 origin-left ${lineColor}`}
      />
    </div>
  );
}

/**
 * Top ornamental brass crest resembling the calligraphic/arabesque header divider in Mihrab Cahaya
 */
export function MihrabTopCrest({
  className = 'w-38 h-8 text-[#9A7637]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 24 H84 M156 24 H224"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <path
        d="M84 24 C96 14 108 10 120 6 C132 10 144 14 156 24 C144 34 132 38 120 42 C108 38 96 34 84 24 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.8"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M120 12 L124.5 21.5 L134 24 L124.5 26.5 L120 36 L115.5 26.5 L106 24 L115.5 21.5 Z"
        fill="currentColor"
        fillOpacity="0.75"
      />
      <circle cx="72" cy="24" r="2.2" fill="currentColor" fillOpacity="0.65" />
      <circle cx="168" cy="24" r="2.2" fill="currentColor" fillOpacity="0.65" />
    </svg>
  );
}

/**
 * Scalloped Moorish Mihrab Arch Frame matching the exact clip-path silhouette
 */
export function ScallopedMihrabFrame({
  className = 'w-full h-full text-[#9A7637]',
  drawOnReveal = false,
}: {
  className?: string;
  drawOnReveal?: boolean;
}) {
  const outerPath =
    'M107 7 C118 14 136 22 154 44 C156 54 162 60 176 70 C186 80 196 90 197 104 L197 314 L17 314 L17 104 C18 90 28 80 38 70 C52 60 58 54 60 44 C78 22 96 14 107 7 Z';
  const innerPath =
    'M107 13 C117 20 133 27 149 48 C151 57 157 62 170 72 C180 81 189 90 190 103 L190 308 L24 308 L24 103 C25 90 34 81 44 72 C57 62 63 57 65 48 C81 27 97 20 107 13 Z';

  return (
    <svg
      viewBox="0 0 214 325"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Outer scalloped brass filigree */}
      {drawOnReveal ? (
        <>
          <motion.path
            d={outerPath}
            stroke="currentColor"
            strokeWidth="1.4"
            strokeOpacity="0.85"
            initial={{ pathLength: 0, opacity: 0.2 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d={innerPath}
            stroke="currentColor"
            strokeWidth="0.75"
            strokeOpacity="0.5"
            initial={{ pathLength: 0, opacity: 0.1 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.25, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M107 1 L111 6 L107 11 L103 6 Z"
            fill="currentColor"
            fillOpacity="0.85"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '107px 6px' }}
          />
        </>
      ) : (
        <>
          <path
            d={outerPath}
            stroke="currentColor"
            strokeWidth="1.4"
            strokeOpacity="0.85"
          />
          <path
            d={innerPath}
            stroke="currentColor"
            strokeWidth="0.75"
            strokeOpacity="0.5"
          />
          {/* Top diamond finial */}
          <path
            d="M107 1 L111 6 L107 11 L103 6 Z"
            fill="currentColor"
            fillOpacity="0.85"
          />
        </>
      )}
    </svg>
  );
}

/**
 * Hanging Moroccan Brass Lantern for top corner ambient sway (mck-hang)
 */
export function HangingBrassLantern({
  className = 'w-24 h-44 text-[#9A7637]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 90 190"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Hanging chain */}
      <line
        x1="45"
        y1="0"
        x2="45"
        y2="56"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.65"
        strokeDasharray="3 2"
      />
      <circle cx="45" cy="59" r="3.5" stroke="currentColor" strokeWidth="1.2" />
      {/* Dome top */}
      <path
        d="M45 63 C35 72 28 82 28 90 H62 C62 82 55 72 45 63 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Lantern body */}
      <path
        d="M26 90 H64 L59 138 H31 L26 90 Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Mihrab window cutout inside lantern */}
      <path
        d="M36 134 V110 C36 104 40 99 45 96 C50 99 54 104 54 110 V134 H36 Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="#D9C38C"
        fillOpacity="0.35"
      />
      {/* Warm inner flame */}
      <ellipse cx="45" cy="118" rx="3" ry="6" fill="#C4A55F" fillOpacity="0.8" />
      {/* Finial bottom */}
      <path
        d="M31 138 L45 156 L59 138"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <circle cx="45" cy="161" r="2.2" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
}

/**
 * Floating Crescent Moon & Breathing Glow (mc-moon / mc-light)
 */
export function CrescentMoonOrnament({
  className = 'w-12 h-12 text-[#D9C38C]',
}: {
  className?: string;
}) {
  return (
    <div className="relative inline-flex items-center justify-center" aria-hidden="true">
      <div
        className="absolute -inset-4 rounded-full mc-light pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(217,195,140,0.34) 0%, rgba(217,195,140,0) 70%)',
        }}
      />
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className={`relative mc-moon ${className}`}
      >
        <path
          d="M29.5 8.5C21.8 9.2 15.8 15.7 15.8 23.6C15.8 32 22.6 38.8 31 38.8C34.2 38.8 37.2 37.8 39.6 36.1C36.6 39.4 32.3 41.5 27.5 41.5C18.4 41.5 11 34.1 11 25C11 15.9 18.4 8.5 27.5 8.5C28.2 8.5 28.8 8.5 29.5 8.5Z"
          fill="currentColor"
          fillOpacity="0.9"
        />
        <path
          d="M35 14L36.2 17.3L39.5 18.5L36.2 19.7L35 23L33.8 19.7L30.5 18.5L33.8 17.3L35 14Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

export function MihrabArchBorder({
  className = 'w-full h-full text-[#C4A55F]',
  drawOnReveal = false,
}: {
  className?: string;
  drawOnReveal?: boolean;
}) {
  const outerArch =
    'M16 544 V200 C16 112 96 42 200 16 C304 42 384 112 384 200 V544 H16 Z';
  const innerArch =
    'M26 534 V204 C26 122 102 56 200 30 C298 56 374 122 374 204 V534 H26 Z';

  return (
    <svg
      viewBox="0 0 400 560"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      {drawOnReveal ? (
        <>
          <motion.path
            d={outerArch}
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.55"
            initial={{ pathLength: 0, opacity: 0.25 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d={innerArch}
            stroke="currentColor"
            strokeWidth="0.75"
            strokeOpacity="0.32"
            initial={{ pathLength: 0, opacity: 0.15 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.35, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          />
        </>
      ) : (
        <>
          <path
            d={outerArch}
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          <path
            d={innerArch}
            stroke="currentColor"
            strokeWidth="0.75"
            strokeOpacity="0.32"
          />
        </>
      )}
    </svg>
  );
}

export function CornerFloralArabesque({
  className = 'w-28 h-28 text-[#9A7637]',
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const transform = `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g
        transform={`translate(${flipX ? 120 : 0}, ${flipY ? 120 : 0}) ${transform}`}
      >
        <path
          d="M10 106 C12 58 34 26 98 14"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />
        <path
          d="M20 84 C28 60 44 42 76 28"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        <path
          d="M26 54 C14 48 14 34 28 32 C34 40 34 48 26 54 Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.52"
        />
        <path
          d="M48 34 C44 20 56 12 66 20 C64 30 56 36 48 34 Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.52"
        />
        <path
          d="M44 58 C56 54 64 62 58 72 C48 72 42 66 44 58 Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeOpacity="0.48"
        />
        {/* Soft blossom buds */}
        <circle cx="18" cy="24" r="3.2" fill="currentColor" fillOpacity="0.48" />
        <circle cx="84" cy="18" r="2.2" fill="currentColor" fillOpacity="0.42" />
        <circle cx="20" cy="96" r="2.2" fill="currentColor" fillOpacity="0.42" />
      </g>
    </svg>
  );
}

export function BottomFloralGarland({
  className = 'w-60 h-14 text-[#9A7637]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 72"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 44 C82 44 122 26 160 18 C198 26 238 44 296 44"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.5"
      />
      <path
        d="M78 39 C68 29 74 20 86 24 C90 32 86 38 78 39 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.48"
      />
      <path
        d="M112 31 C106 19 116 12 126 19 C126 28 120 32 112 31 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.48"
      />
      <path
        d="M242 39 C252 29 246 20 234 24 C230 32 234 38 242 39 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.48"
      />
      <path
        d="M208 31 C214 19 204 12 194 19 C194 28 200 32 208 31 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.48"
      />
      <circle
        cx="160"
        cy="18"
        r="5.5"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <circle cx="160" cy="18" r="2" fill="currentColor" fillOpacity="0.75" />
    </svg>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Walimatul Khitan',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-b from-[#1E2D42] to-[#16233A] text-[#D9C38C] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <IslamicStarOrnament className="w-10 h-10 mb-3 opacity-75" />
        <p className="font-serif text-base tracking-wide opacity-90">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
