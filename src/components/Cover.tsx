import React, { useState } from 'react';
import { motion } from 'motion/react';
import { invitationData } from '../data/invitation';
import {
  CornerFloralArabesque,
  HangingBrassLantern,
  IslamicStarOrnament,
  MihrabArchBorder,
  MihrabTopCrest,
  ResilientImage,
  ScallopedMihrabFrame,
} from './OrnamentArt';

interface CoverProps {
  guestName: string | null;
  onOpen: () => void;
}

export function Cover({ guestName, onOpen }: CoverProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen();
  };

  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24, scale: 1.02 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center text-center px-5 py-6 sm:py-10"
      style={{
        background:
          'linear-gradient(180deg, #F6F3EC 0%, #EFF1F1 46%, #F5F3EA 100%)',
      }}
      aria-label="Halaman Pembuka Undangan"
    >
      {/* Layered Ambient Animated Scene (matching mihrab-khitan) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-clip"
        aria-hidden="true"
      >
        {/* Soft Watercolor Wash */}
        <div
          className="absolute -left-[9%] top-[4%] w-[118%] h-[65%] mck-drift opacity-45"
          style={{
            background:
              'radial-gradient(60% 50% at 50% 42%, rgba(196, 165, 95, 0.16) 0%, rgba(91, 116, 128, 0.08) 55%, rgba(246, 243, 236, 0) 100%)',
          }}
        />

        {/* Ghostly Architectural Double-Mihrab Silhouette */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 0.14, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 top-[9%] -translate-x-1/2 w-[280px] sm:w-[390px] h-[380px] sm:h-[440px]"
        >
          <MihrabArchBorder className="w-full h-full text-[#5B7480]" />
        </motion.div>

        {/* Swaying Hanging Brass Lantern (top-right) */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -right-2 sm:right-6 lg:right-[14%] -top-3 w-16 sm:w-24 mck-hang"
        >
          <HangingBrassLantern className="w-full h-auto text-[#9A7637]" />
        </motion.div>

        {/* Swaying Floral Ornaments */}
        <CornerFloralArabesque className="absolute -left-5 -top-4 sm:left-4 lg:left-[12%] w-24 sm:w-36 text-[#9A7637]/65 mck-sway origin-top-left" />
        <CornerFloralArabesque
          className="absolute -left-6 -bottom-4 sm:left-4 lg:left-[12%] w-28 sm:w-40 text-[#9A7637]/65 mck-sway origin-bottom-left"
          flipY
        />
        <CornerFloralArabesque
          className="absolute -right-6 -bottom-4 sm:right-4 lg:right-[12%] w-28 sm:w-40 text-[#9A7637]/65 mck-sway origin-bottom-right"
          flipX
          flipY
        />

        {/* Breathing Gold Star Sparkles */}
        <div className="hidden sm:block absolute left-5 sm:left-[18%] top-[38%] mck-breathe">
          <IslamicStarOrnament className="w-6 h-6 text-[#C4A55F]/75" />
        </div>
        <div className="hidden sm:block absolute right-6 sm:right-[18%] top-[54%] mck-breathe">
          <IslamicStarOrnament className="w-5 h-5 text-[#9A7637]/65" />
        </div>

        {/* Soft Vertical Paper Veil */}
        <div
          className="absolute inset-x-0 top-[6%] h-[78%]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(246,243,236,0) 0%, rgba(246,243,236,.42) 16%, rgba(246,243,236,.5) 84%, rgba(246,243,236,0) 100%)',
          }}
        />
      </div>

      {/* Main Centered Cover Stack */}
      <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center">
        <p className="inv-enter text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#6B5A2E]">
          Undangan Walimatul Khitan
        </p>

        <div className="inv-enter inv-delay-1 mt-1.5 sm:mt-2">
          <MihrabTopCrest className="w-32 sm:w-38 h-7 sm:h-8 text-[#9A7637]" />
        </div>

        {/* Fluid Scalloped Mihrab Gate Frame with Luminous Halo */}
        <div className="inv-enter inv-delay-2 relative mt-1.5 sm:mt-2 w-[clamp(172px,46vw,232px)] aspect-[214/325] mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.78 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none -inset-6 absolute rounded-full mc-light"
            style={{
              background:
                'radial-gradient(circle, rgba(217, 195, 140, 0.32) 0%, rgba(217, 195, 140, 0) 70%)',
            }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 mihrab-scallop-clip overflow-hidden bg-[#FFFFFF]">
            <motion.div
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-[7%] top-[8%] bottom-[5%]"
            >
              <ResilientImage
                src={invitationData.child.heroPhoto}
                alt={invitationData.child.fullName}
                fallbackTitle={invitationData.child.fullName}
                className="w-full h-full object-contain object-bottom"
              />
            </motion.div>
          </div>
          <div className="pointer-events-none absolute inset-0 z-10">
            <ScallopedMihrabFrame className="w-full h-full text-[#9A7637]" />
          </div>
        </div>

        <p className="inv-enter inv-delay-3 mt-2 sm:mt-3 font-script text-[1.5rem] sm:text-[2rem] text-[#9A7637] leading-tight">
          Dengan penuh rasa syukur
        </p>

        {/* Child Name in Marcellus */}
        <h1 className="inv-enter inv-delay-3 mt-0.5 font-serif text-[1.95rem] sm:text-[2.75rem] font-normal leading-[1.1] tracking-[0.015em] text-[#1E2D42]">
          {invitationData.child.shortName}
        </h1>

        {/* Event Date with Flanking Expanding Brass Hairlines */}
        <div
          className="inv-enter inv-delay-4 mt-1.5 sm:mt-2.5 inline-flex items-center gap-2 sm:gap-2.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full"
          style={{
            background:
              'radial-gradient(70% 130% at 50% 50%, rgba(246,243,236,.95) 0%, rgba(246,243,236,.82) 55%, rgba(246,243,236,0) 100%)',
          }}
        >
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="w-5 sm:w-7 h-px bg-[#9A7637]/60 origin-right"
          />
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-[#29435E] tabular-nums whitespace-nowrap">
            {invitationData.event.dateDisplay}
          </p>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="w-5 sm:w-7 h-px bg-[#9A7637]/60 origin-left"
          />
        </div>

        {/* Guest Card */}
        <div
          className="inv-enter inv-delay-5 mt-3 sm:mt-4 w-full max-w-[300px] sm:max-w-[320px] px-5 py-3 sm:px-6 sm:py-4 rounded-[18px] sm:rounded-[20px] border border-[#5B7480]/25 bg-[#F6F3EC]/90"
          style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.65) inset' }}
        >
          <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#6B5A2E]">
            Kepada Yth.
          </p>
          <p className="mt-1 font-serif text-base sm:text-xl font-medium leading-snug text-[#1E2D42] break-words">
            {guestName || 'Bapak/Ibu/Saudara/i'}
          </p>
          <p className="mt-0.5 text-[11px] sm:text-xs text-[#4A6270]">
            Anda diundang ke acara Walimatul Khitan.
          </p>
        </div>

        {/* Buka Undangan Button */}
        <button
          type="button"
          onClick={handleOpenClick}
          className="inv-enter inv-delay-6 mt-3.5 sm:mt-4 w-full max-w-[240px] min-h-[46px] sm:min-h-[48px] px-7 rounded-[10px] border border-[#16233A] bg-[#1E2D42] text-[#F6F3EC] hover:bg-[#16233A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7637] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F3EC] transition-all duration-200 text-[11px] font-semibold tracking-[0.2em] uppercase cursor-pointer whitespace-nowrap"
          style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.15) inset' }}
        >
          Buka Undangan
        </button>
      </div>
    </motion.section>
  );
}
