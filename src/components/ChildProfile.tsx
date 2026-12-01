import React from 'react';
import { motion } from 'motion/react';
import { invitationData } from '../data/invitation';
import {
  CornerFloralArabesque,
  OrnamentalDivider,
  ResilientImage,
  ScallopedMihrabFrame,
} from './OrnamentArt';

export function ChildProfile() {
  return (
    <section
      id="profil-anak"
      data-band="couple"
      className="relative w-full bg-[#FEFBF4] text-[#1E2D42] py-16 sm:py-24 px-5 border-b border-[#5B7480]/20"
    >
      <div className="max-w-2xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#6B5A2E]"
        >
          Putra Kami
        </motion.p>

        <OrnamentalDivider />

        {/* Scalloped Mihrab Portrait with Blooming Floral Accents */}
        <div className="relative mx-auto my-7 w-[clamp(196px,56vw,236px)] aspect-[214/325]">
          <motion.div
            initial={{ opacity: 0, scale: 0.68, rotate: -12 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none -top-5 -left-6 absolute w-14 sm:w-16 h-14 sm:h-16 z-20"
          >
            <CornerFloralArabesque className="w-full h-full text-[#9A7637]/70 mck-sway" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.68, rotate: 12 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none -bottom-4 -right-6 absolute w-14 sm:w-16 h-14 sm:h-16 z-20"
          >
            <CornerFloralArabesque
              className="w-full h-full text-[#9A7637]/70 mck-sway"
              flipX
              flipY
            />
          </motion.div>

          <div className="absolute inset-0 mihrab-scallop-clip overflow-hidden bg-[#FFFFFF]">
            <motion.div
              initial={{ opacity: 0, scale: 1.06 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-[7%] top-[8%] bottom-[5%]"
            >
              <ResilientImage
                src={invitationData.child.profilePhoto}
                alt={`Potret ${invitationData.child.fullName}`}
                fallbackTitle={invitationData.child.fullName}
                className="w-full h-full object-cover object-top"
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

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl sm:text-4xl font-medium text-[#1E2D42] tracking-[0.005em]"
        >
          {invitationData.child.fullName}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2.5 text-sm sm:text-base text-[#4A6270]"
        >
          Nama panggilan:{' '}
          <span className="font-medium text-[#1E2D42]">
            {invitationData.child.nickname}
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 pt-6 border-t border-[#5B7480]/20 max-w-md mx-auto"
        >
          <p className="mc-parents font-serif text-xl sm:text-2xl text-[#1E2D42] font-medium leading-relaxed">
            {`Putra dari\n${invitationData.child.fatherName} & ${invitationData.child.motherName}`}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
