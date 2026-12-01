import React from 'react';
import { motion } from 'motion/react';
import { invitationData } from '../data/invitation';
import {
  BottomFloralGarland,
  CornerFloralArabesque,
  MihrabArchBorder,
  OrnamentalDivider,
} from './OrnamentArt';

export function Closing() {
  return (
    <>
      <section
        id="penutup"
        data-band="closing"
        className="relative w-full bg-[#16233A] text-[#F6F3EC] py-16 sm:py-24 px-5 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-0 islamic-pattern-brass opacity-75"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(196, 165, 95, 0.14) 0%, rgba(22, 35, 58, 0.92) 78%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="relative px-6 sm:px-14 py-14 sm:py-16 text-center bg-[#1E2D42]/60">
            <div className="pointer-events-none absolute inset-0">
              <MihrabArchBorder
                className="w-full h-full text-[#C4A55F]"
                drawOnReveal
              />
            </div>

            <CornerFloralArabesque
              className="pointer-events-none absolute bottom-2 left-2 w-16 h-16 text-[#D9C38C]/55 mck-sway"
              flipY
            />
            <CornerFloralArabesque
              className="pointer-events-none absolute bottom-2 right-2 w-16 h-16 text-[#D9C38C]/55 mck-sway"
              flipX
              flipY
            />

            <div className="relative z-10 max-w-xl mx-auto space-y-5">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-lg sm:text-xl leading-relaxed text-[#F6F3EC]/92"
              >
                Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila
                Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa kepada
                putra kami.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-lg sm:text-xl leading-relaxed text-[#F6F3EC]/92"
              >
                Semoga Allah SWT senantiasa memberikan kesehatan, keberkahan,
                menjadikannya anak yang saleh, berbakti kepada orang tua, serta
                bermanfaat bagi agama dan sesama.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm sm:text-base text-[#D9C38C]"
              >
                Terima kasih atas doa dan kehadirannya.
              </motion.p>

              <OrnamentalDivider light />

              <motion.p
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-script text-[1.8rem] sm:text-4xl text-[#D9C38C] leading-snug"
              >
                Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="pt-4"
              >
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D9C38C]/80">
                  Hormat kami,
                </p>
                <p className="font-serif text-2xl sm:text-[1.65rem] font-normal text-[#FFFFFF] mt-2">
                  {invitationData.child.fatherName} &amp;{' '}
                  {invitationData.child.motherName}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 0.8, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <BottomFloralGarland className="w-52 h-12 text-[#C4A55F] mx-auto pt-2" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full bg-[#0F1828] text-[#D9C38C] border-t border-[#C4A55F]/25 py-10 px-5 text-center">
        <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#C4A55F]">
          Walimatul Khitan
        </p>
        <p className="font-serif text-2xl font-medium text-[#F6F3EC] mt-1.5">
          {invitationData.child.fullName}
        </p>
        <p className="text-xs text-[#F6F3EC]/70 mt-2">
          Terima kasih atas doa dan kehadirannya.
        </p>
        <p className="text-xs text-[#C4A55F]/80 mt-3 tabular-nums tracking-widest">
          {invitationData.event.yearDisplay}
        </p>
      </footer>
    </>
  );
}
