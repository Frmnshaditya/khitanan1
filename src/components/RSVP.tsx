import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { OrnamentalDivider } from './OrnamentArt';

interface RSVPProps {
  defaultGuestName: string | null;
  onRsvpSubmitted: (payload: {
    name: string;
    guestsCount: number;
    attendance: 'hadir' | 'tidak_hadir';
    message: string;
  }) => void;
}

export function RSVP({ defaultGuestName, onRsvpSubmitted }: RSVPProps) {
  const [name, setName] = useState(defaultGuestName || '');
  const [guestsCount, setGuestsCount] = useState('2');
  const [attendance, setAttendance] = useState<'hadir' | 'tidak_hadir'>('hadir');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorText('Mohon isi nama lengkap Bapak/Ibu/Saudara/i.');
      return;
    }

    setErrorText(null);
    const parsedCount = Number(guestsCount) || 1;
    onRsvpSubmitted({
      name: trimmedName,
      guestsCount: attendance === 'hadir' ? parsedCount : 0,
      attendance,
      message: message.trim(),
    });

    setSubmittedNotice(
      attendance === 'hadir'
        ? `Terima kasih, ${trimmedName}. Konfirmasi kehadiran (${parsedCount} orang) telah kami terima.`
        : `Terima kasih, ${trimmedName}. Konfirmasi Anda telah kami catat.`
    );
    setMessage('');
  };

  return (
    <section
      id="rsvp"
      data-band="rsvp"
      className="relative w-full bg-[#F6F3EC] text-[#1E2D42] py-16 sm:py-24 px-5 border-y border-[#5B7480]/20"
    >
      <div className="max-w-xl mx-auto">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#6B5A2E]">
              RSVP
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E2D42] mt-2">
              Konfirmasi Kehadiran
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#4A6270] leading-relaxed">
              Kami berharap Bapak/Ibu/Saudara/i dapat hadir dan memberikan doa restu
              kepada putra kami.
            </p>
          </motion.div>
          <OrnamentalDivider />
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 rounded-[20px] bg-[#FEFBF4]/92 border border-[#5B7480]/26 p-6 sm:p-8 space-y-5"
          style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.65) inset' }}
          noValidate
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <label
              htmlFor="rsvp-name"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#29435E] mb-2"
            >
              Nama Lengkap
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errorText) setErrorText(null);
              }}
              placeholder="Contoh: Bapak Ahmad Fauzi"
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[10px] bg-[#FFFFFF] border border-[#5B7480]/30 focus:border-[#1E2D42] focus:outline-none text-base sm:text-sm text-[#1E2D42] placeholder:text-[#8898A2]"
              required
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#29435E] mb-2">
                Konfirmasi Kehadiran
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setAttendance('hadir')}
                  className={`min-h-[44px] px-3 py-2 rounded-[10px] text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    attendance === 'hadir'
                      ? 'bg-[#1E2D42] text-[#F6F3EC] border-[#16233A]'
                      : 'bg-[#FFFFFF] text-[#29435E] border-[#5B7480]/30 hover:border-[#1E2D42]'
                  }`}
                >
                  Hadir
                </button>
                <button
                  type="button"
                  onClick={() => setAttendance('tidak_hadir')}
                  className={`min-h-[44px] px-3 py-2 rounded-[10px] text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    attendance === 'tidak_hadir'
                      ? 'bg-[#1E2D42] text-[#F6F3EC] border-[#16233A]'
                      : 'bg-[#FFFFFF] text-[#29435E] border-[#5B7480]/30 hover:border-[#1E2D42]'
                  }`}
                >
                  Tidak Hadir
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="rsvp-count"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#29435E] mb-2"
              >
                Jumlah Orang
              </label>
              <select
                id="rsvp-count"
                value={guestsCount}
                onChange={(e) => setGuestsCount(e.target.value)}
                disabled={attendance === 'tidak_hadir'}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[10px] bg-[#FFFFFF] border border-[#5B7480]/30 focus:border-[#1E2D42] focus:outline-none text-base sm:text-sm text-[#1E2D42] disabled:opacity-50"
              >
                <option value="1">1 Orang</option>
                <option value="2">2 Orang</option>
                <option value="3">3 Orang</option>
                <option value="4">4 Orang</option>
                <option value="5">5 Orang atau lebih</option>
              </select>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <label
              htmlFor="rsvp-message"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#29435E] mb-2"
            >
              Pesan (Opsional)
            </label>
            <textarea
              id="rsvp-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan pesan singkat atau konfirmasi waktu kedatangan..."
              className="w-full px-3.5 py-2.5 rounded-[10px] bg-[#FFFFFF] border border-[#5B7480]/30 focus:border-[#1E2D42] focus:outline-none text-base sm:text-sm text-[#1E2D42] placeholder:text-[#8898A2] resize-y"
            />
          </motion.div>

          {errorText && (
            <p className="text-xs text-[#9A3412]" role="alert">
              {errorText}
            </p>
          )}

          {submittedNotice && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-start gap-2.5 p-3.5 rounded-[10px] bg-[#1E2D42]/8 border border-[#1E2D42]/25 text-[#1E2D42] text-sm"
              role="status"
            >
              <CheckCircle2
                className="w-4 h-4 text-[#1E2D42] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{submittedNotice}</span>
            </motion.div>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] px-6 py-3 rounded-[10px] border border-[#16233A] bg-[#1E2D42] text-[#F6F3EC] hover:bg-[#16233A] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7637] transition-all duration-200 text-[11px] font-semibold tracking-[0.2em] uppercase cursor-pointer"
            style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.15) inset' }}
          >
            Kirim Konfirmasi
          </button>
        </motion.form>
      </div>
    </section>
  );
}
