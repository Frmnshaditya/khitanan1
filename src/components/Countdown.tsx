import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { invitationData } from '../data/invitation';
import { OrnamentalDivider } from './OrnamentArt';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const targetTime = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = targetTime - now;

  if (Number.isNaN(targetTime) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(invitationData.event.isoDateTime)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft(invitationData.event.isoDateTime));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <section
      id="hitung-mundur"
      data-band="countdown"
      className="relative w-full bg-[#16233A] text-[#F6F3EC] py-16 sm:py-20 px-5 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 islamic-pattern-brass opacity-70"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#D9C38C]"
        >
          Menuju Hari Bahagia
        </motion.p>

        <OrnamentalDivider light />

        {timeLeft.isPast ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="py-6"
          >
            <p className="font-serif text-2xl sm:text-3xl text-[#D9C38C]">
              Alhamdulillah, acara telah terlaksana.
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-4 gap-2 sm:gap-5 max-w-xl mx-auto mt-6">
            {units.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 22, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-[12px] sm:rounded-[14px] border border-[#C4A55F]/45 bg-[#1E2D42]/75 py-3.5 sm:py-6 px-1.5 sm:px-2 flex flex-col items-center justify-center"
              >
                <span className="font-serif text-2xl sm:text-5xl font-medium text-[#D9C38C] tabular-nums leading-none">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="mt-1.5 sm:mt-2 text-[9px] sm:text-xs font-semibold uppercase tracking-[0.08em] sm:tracking-[0.18em] text-[#F6F3EC]/80">
                  {unit.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
