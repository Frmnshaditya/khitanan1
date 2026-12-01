import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, HeartHandshake } from 'lucide-react';
import { GuestWishItem } from '../data/invitation';
import { CrescentMoonOrnament, OrnamentalDivider } from './OrnamentArt';

interface GuestWishesProps {
  defaultGuestName: string | null;
  wishes: GuestWishItem[];
  onAddWish: (name: string, message: string) => void;
}

function formatWishDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export function GuestWishes({
  defaultGuestName,
  wishes,
  onAddWish,
}: GuestWishesProps) {
  const [name, setName] = useState(defaultGuestName || '');
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState<string | null>(null);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setErrorText('Mohon lengkapi nama dan doa/ucapan terbaik Anda.');
      return;
    }

    setErrorText(null);
    onAddWish(trimmedName, trimmedMessage);
    setMessage('');
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 4000);
  };

  return (
    <section
      id="doa-ucapan"
      className="relative w-full bg-[#FEFBF4] text-[#1E2D42] py-16 sm:py-24 px-5 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#6B5A2E]">
              Guest Wishes
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E2D42] mt-2">
              Doa &amp; Ucapan
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4A6270]">
              Berikan doa terbaik untuk putra kami.
            </p>
          </motion.div>
          <OrnamentalDivider />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -18, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 rounded-[20px] bg-[#F6F3EC]/86 border border-[#5B7480]/26 p-6 space-y-4"
            style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.65) inset' }}
            noValidate
          >
            <div>
              <label
                htmlFor="wish-name"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#29435E] mb-2"
              >
                Nama
              </label>
              <input
                id="wish-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errorText) setErrorText(null);
                }}
                placeholder="Nama Anda"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[10px] bg-[#FFFFFF] border border-[#5B7480]/30 focus:border-[#1E2D42] focus:outline-none text-base sm:text-sm text-[#1E2D42] placeholder:text-[#8898A2]"
                required
              />
            </div>

            <div>
              <label
                htmlFor="wish-message"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#29435E] mb-2"
              >
                Pesan atau Doa
              </label>
              <textarea
                id="wish-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errorText) setErrorText(null);
                }}
                placeholder="Tuliskan doa terbaik untuk Muhammad Al-Fatih..."
                className="w-full px-3.5 py-2.5 rounded-[10px] bg-[#FFFFFF] border border-[#5B7480]/30 focus:border-[#1E2D42] focus:outline-none text-base sm:text-sm text-[#1E2D42] placeholder:text-[#8898A2] resize-y"
                required
              />
            </div>

            {errorText && (
              <p className="text-xs text-[#9A3412]" role="alert">
                {errorText}
              </p>
            )}

            {sentSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-2 p-3 rounded-[10px] bg-[#1E2D42]/8 border border-[#1E2D42]/25 text-xs text-[#1E2D42]"
                role="status"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[#1E2D42] shrink-0"
                  aria-hidden="true"
                />
                <span>Doa dan ucapan Anda telah ditambahkan. Jazakumullahu khairan.</span>
              </motion.div>
            )}

            <button
              type="submit"
              className="w-full min-h-[46px] px-5 py-2.5 rounded-[10px] border border-[#16233A] bg-[#1E2D42] text-[#F6F3EC] hover:bg-[#16233A] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7637] transition-all duration-200 text-[11px] font-semibold tracking-[0.2em] uppercase cursor-pointer"
              style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.15) inset' }}
            >
              Kirim Doa
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 18, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-[20px] bg-[#F6F3EC]/86 border border-[#5B7480]/26 p-5 sm:p-6"
            style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.65) inset' }}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#5B7480]/20">
              <h3 className="font-serif text-xl font-medium text-[#1E2D42]">
                Untaian Doa Tamu
              </h3>
              <span className="text-xs text-[#4A6270] tabular-nums">
                {wishes.length} ucapan
              </span>
            </div>

            {wishes.length === 0 ? (
              <div className="py-12 px-4 text-center flex flex-col items-center justify-center">
                <CrescentMoonOrnament className="w-9 h-9 text-[#9A7637] mb-3" />
                <HeartHandshake
                  className="w-5 h-5 text-[#29435E]/65 mb-2"
                  aria-hidden="true"
                />
                <p className="font-serif text-xl text-[#1E2D42]">
                  Belum ada doa dan ucapan tertulis.
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4A6270] max-w-xs leading-relaxed">
                  Jadilah yang pertama menuliskan doa restu terbaik untuk putra
                  kami melalui formulir di samping.
                </p>
              </div>
            ) : (
              <div className="max-h-[380px] overflow-y-auto wishes-scroll pr-1.5 space-y-3.5">
                {wishes.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.38,
                      delay: Math.min(idx * 0.04, 0.2),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="p-4 rounded-[14px] bg-[#FEFBF4] border border-[#5B7480]/20"
                  >
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#4A6270]">
                      <span className="inline-flex items-center gap-1.5 font-serif text-base font-medium text-[#1E2D42]">
                        <span>{item.name}</span>
                        <img
                          src="/assets/aistudio/blue_check_transparent.png"
                          alt="Terverifikasi"
                          referrerPolicy="no-referrer"
                          className="w-4 h-4 object-contain shrink-0 select-none pointer-events-none"
                        />
                      </span>
                      {item.attendance && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#29435E]">
                            {item.attendance === 'hadir'
                              ? 'Insya Allah Hadir'
                              : 'Berhalangan Hadir'}
                          </span>
                        </>
                      )}
                      {item.createdAt && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{formatWishDate(item.createdAt)}</span>
                        </>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-[#29435E] leading-relaxed whitespace-pre-line">
                      {item.message}
                    </p>
                  </motion.article>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
