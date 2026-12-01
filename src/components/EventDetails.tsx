import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import { invitationData } from '../data/invitation';
import {
  BottomFloralGarland,
  CornerFloralArabesque,
  IslamicStarOrnament,
  OrnamentalDivider,
} from './OrnamentArt';

export function EventDetails() {
  const schedules = invitationData.event.schedules;
  const isMultiple = schedules.length > 1;

  return (
    <section
      id="acara"
      data-band="events"
      className="relative w-full bg-[#F6F3EC] text-[#1E2D42] py-16 sm:py-24 px-5 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 islamic-pattern-paper opacity-65"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#6B5A2E]">
            Simpan Tanggalnya
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1E2D42] mt-2">
            Walimatul Khitan
          </h2>
          <p className="font-script text-3xl sm:text-4xl text-[#9A7637] mt-1">
            {invitationData.child.fullName}
          </p>
        </motion.div>

        <OrnamentalDivider />

        <div
          className={`mt-8 mx-auto grid gap-6 ${
            isMultiple
              ? 'grid-cols-1 md:grid-cols-2 max-w-4xl'
              : 'grid-cols-1 max-w-xl'
          }`}
        >
          {schedules.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative bg-[#FEFBF4]/92 border border-[#5B7480]/26 pt-12 pb-10 px-6 sm:px-10 arch-frame-top text-center"
              style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.65) inset' }}
            >
              <div
                className="pointer-events-none absolute inset-2.5 arch-frame-top border border-[#9A7637]/30"
                aria-hidden="true"
              />

              <CornerFloralArabesque
                className="pointer-events-none absolute bottom-1.5 left-1.5 w-14 h-14 text-[#9A7637]/55 mck-sway"
                flipY
              />
              <CornerFloralArabesque
                className="pointer-events-none absolute bottom-1.5 right-1.5 w-14 h-14 text-[#9A7637]/55 mck-sway"
                flipX
                flipY
              />

              <div className="relative z-10 flex flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  <IslamicStarOrnament className="w-5 h-5 text-[#9A7637] mb-3" />
                </motion.div>

                <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium text-[#1E2D42]">
                  {item.title}
                </h3>

                <div className="w-full max-w-sm mt-6 space-y-4 text-sm sm:text-base text-[#29435E]">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center gap-1"
                  >
                    <Calendar
                      className="w-4 h-4 text-[#9A7637]"
                      aria-hidden="true"
                    />
                    <p className="font-medium text-[#1E2D42]">
                      {item.day}, {item.dateText}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center gap-1"
                  >
                    <Clock
                      className="w-4 h-4 text-[#9A7637]"
                      aria-hidden="true"
                    />
                    <p className="tabular-nums">{item.timeText}</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="pt-2 border-t border-[#5B7480]/20 flex flex-col items-center gap-1"
                  >
                    <MapPin
                      className="w-4 h-4 text-[#9A7637]"
                      aria-hidden="true"
                    />
                    <p className="font-serif text-lg font-medium text-[#1E2D42]">
                      {item.venueName}
                    </p>
                    <p className="text-xs sm:text-sm text-[#4A6270] leading-relaxed max-w-xs">
                      {item.address}
                    </p>
                  </motion.div>
                </div>

                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  href={item.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center justify-center gap-2 min-h-[46px] px-7 rounded-[10px] border border-[#16233A] bg-[#1E2D42] text-[#F6F3EC] hover:bg-[#16233A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7637] transition-all duration-200 text-[11px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap"
                  style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.15) inset' }}
                >
                  <Navigation
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Lihat Lokasi</span>
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 0.75, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <BottomFloralGarland className="w-56 h-12 text-[#9A7637] mx-auto mt-10" />
        </motion.div>
      </div>
    </section>
  );
}
