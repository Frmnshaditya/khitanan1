import React from 'react';
import { motion } from 'motion/react';
import { invitationData } from '../data/invitation';
import {
  BottomFloralGarland,
  CornerFloralArabesque,
  HangingBrassLantern,
  IslamicStarOrnament,
  MihrabTopCrest,
  ResilientImage,
  ScallopedMihrabFrame,
} from './OrnamentArt';

export function Hero() {
  return (
    <section
      id="hero"
      data-band="splash"
      className="relative w-full text-[#1E2D42] py-16 sm:py-24 px-5 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #F6F3EC 0%, #EFF1F1 52%, #FEFBF4 100%)',
      }}
    >
      {/* Ambient Scene Layer */}
      <div
        className="pointer-events-none absolute inset-0 islamic-pattern-paper opacity-75"
        aria-hidden="true"
      />
      <motion.div
        initial={{ opacity: 0, y: -26 }}
        animate={{ opacity: 0.75, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -right-2 sm:right-8 lg:right-[14%] -top-2 w-20 sm:w-24 mck-hang"
        aria-hidden="true"
      >
        <HangingBrassLantern className="w-full h-auto text-[#9A7637]" />
      </motion.div>
      <CornerFloralArabesque className="pointer-events-none absolute top-3 left-3 sm:left-8 w-24 h-24 sm:w-32 sm:h-32 text-[#9A7637]/60 mck-sway" />
      <CornerFloralArabesque
        className="pointer-events-none absolute bottom-3 right-3 sm:right-8 w-24 h-24 sm:w-32 sm:h-32 text-[#9A7637]/55 mck-sway"
        flipX
        flipY
      />
      <div
        className="pointer-events-none absolute left-6 sm:left-[16%] top-[44%] mck-breathe"
        aria-hidden="true"
      >
        <IslamicStarOrnament className="w-5 h-5 text-[#C4A55F]/75" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Bloom Crest */}
        <div className="mc-open-bloom flex flex-col items-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#6B5A2E]">
            Undangan Walimatul Khitan
          </p>
          <MihrabTopCrest className="w-40 h-8 text-[#9A7637] mt-2" />
        </div>

        {/* Staggered Rise: Bismillah & Greeting */}
        <div className="mc-open-rise-1">
          <p
            className="font-arabic text-2xl sm:text-3xl text-[#1E2D42] mt-4"
            lang="ar"
          >
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </p>

          <h2 className="font-script text-[1.85rem] sm:text-4xl text-[#9A7637] mt-2.5 leading-snug px-2">
            Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#4A6270] max-w-xl mx-auto leading-relaxed">
            Dengan penuh rasa syukur serta memohon rahmat dan ridho Allah SWT,
            kami bermaksud menyelenggarakan acara syukuran khitan putra kami:
          </p>
        </div>

        {/* Scalloped Mihrab Frame Settlement with Brass Filigree Draw */}
        <div className="mc-open-frame relative mx-auto mt-8 mb-6 w-[clamp(210px,62vw,268px)] aspect-[214/325]">
          <div
            className="pointer-events-none -inset-6 absolute rounded-full mc-light"
            style={{
              background:
                'radial-gradient(circle, rgba(217, 195, 140, 0.25) 0%, rgba(217, 195, 140, 0) 70%)',
            }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 mihrab-scallop-clip overflow-hidden bg-[#FFFFFF]">
            <motion.div
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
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
            <ScallopedMihrabFrame
              className="w-full h-full text-[#9A7637]"
              drawOnReveal
            />
          </div>
        </div>

        {/* Expanding Rule */}
        <div className="mc-open-wide flex items-center justify-center gap-3 my-4" aria-hidden="true">
          <span className="h-px w-14 bg-[#9A7637]/50" />
          <IslamicStarOrnament className="w-4 h-4 text-[#9A7637]" />
          <span className="h-px w-14 bg-[#9A7637]/50" />
        </div>

        {/* Child Name in Marcellus */}
        <div className="mc-open-rise-2">
          <h1 className="font-serif text-[1.9rem] sm:text-5xl font-normal text-[#1E2D42] tracking-[0.015em] leading-[1.15]">
            {invitationData.child.fullName}
          </h1>
        </div>

        {/* Settling Date & Parents */}
        <div className="mc-open-set mt-5">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#4A6270]">
            Putra dari
          </p>
          <p className="font-serif text-xl sm:text-2xl font-medium text-[#29435E] mt-1.5">
            {invitationData.child.fatherName} &amp; {invitationData.child.motherName}
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 0.8, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <BottomFloralGarland className="w-56 h-12 text-[#9A7637] mx-auto mt-7" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
