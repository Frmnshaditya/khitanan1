import React from 'react';
import { motion } from 'motion/react';
import {
  CornerFloralArabesque,
  CrescentMoonOrnament,
  MihrabArchBorder,
  OrnamentalDivider,
} from './OrnamentArt';

export function IslamicQuote() {
  return (
    <section
      id="doa"
      data-band="quote"
      className="relative w-full bg-[#1E2D42] text-[#F6F3EC] py-16 sm:py-24 px-5 overflow-hidden"
    >
      {/* Subtle Brass Geometric Lattice */}
      <div
        className="pointer-events-none absolute inset-0 islamic-pattern-brass opacity-75"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(41, 67, 94, 0.25) 0%, rgba(22, 35, 58, 0.85) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="relative px-6 sm:px-14 py-14 sm:py-16 text-center bg-[#16233A]/65">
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

          <div className="relative z-10 max-w-xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -14, rotate: -10 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 flex justify-center"
            >
              <CrescentMoonOrnament className="w-10 h-10 text-[#D9C38C]" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-arabic text-2xl sm:text-3xl text-[#D9C38C] mb-2"
              lang="ar"
            >
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </motion.p>

            <OrnamentalDivider light />

            <motion.blockquote
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-xl sm:text-2xl md:text-[1.6rem] leading-relaxed text-[#F6F3EC] font-normal"
            >
              &ldquo;Ya Allah, jadikanlah anak kami anak yang saleh, berbakti kepada
              kedua orang tua, memiliki akhlak mulia, serta tumbuh menjadi pribadi
              yang bermanfaat bagi agama, keluarga, dan sesama.&rdquo;
            </motion.blockquote>

            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-script text-3xl sm:text-4xl text-[#D9C38C]"
            >
              Aamiin Ya Rabbal Alamiin
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
