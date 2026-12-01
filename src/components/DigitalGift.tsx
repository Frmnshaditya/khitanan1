import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, MapPin } from 'lucide-react';
import { invitationData } from '../data/invitation';

function BcaEmblemLogo() {
  return (
    <img
      src="/assets/aistudio/bca_logo_transparent.png"
      alt="Logo Bank BCA"
      referrerPolicy="no-referrer"
      className="h-7 sm:h-8 w-auto object-contain select-none pointer-events-none"
    />
  );
}

function EmvGoldChip() {
  return (
    <div
      className="w-11 h-8 rounded-[6px] border border-[#9E7C38]/75 overflow-hidden relative shadow-xs"
      style={{
        background:
          'linear-gradient(135deg, #E7CC7E 0%, #CFA64C 48%, #E4C879 75%, #B88E38 100%)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 44 32" className="w-full h-full" fill="none">
        <rect
          x="14"
          y="7"
          width="16"
          height="18"
          rx="3"
          stroke="#7A5B1F"
          strokeWidth="1"
          strokeOpacity="0.7"
        />
        <line x1="0" y1="11" x2="14" y2="11" stroke="#7A5B1F" strokeWidth="1" strokeOpacity="0.65" />
        <line x1="0" y1="21" x2="14" y2="21" stroke="#7A5B1F" strokeWidth="1" strokeOpacity="0.65" />
        <line x1="30" y1="11" x2="44" y2="11" stroke="#7A5B1F" strokeWidth="1" strokeOpacity="0.65" />
        <line x1="30" y1="21" x2="44" y2="21" stroke="#7A5B1F" strokeWidth="1" strokeOpacity="0.65" />
        <line x1="22" y1="0" x2="22" y2="7" stroke="#7A5B1F" strokeWidth="1" strokeOpacity="0.65" />
        <line x1="22" y1="25" x2="22" y2="32" stroke="#7A5B1F" strokeWidth="1" strokeOpacity="0.65" />
      </svg>
    </div>
  );
}

function CardTextureOverlay() {
  return (
    <svg
      viewBox="0 0 420 250"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      {/* Soft overlapping circles */}
      <circle cx="130" cy="145" r="88" fill="#E3E8E6" fillOpacity="0.45" />
      <circle cx="215" cy="40" r="68" fill="#FFFFFF" fillOpacity="0.7" />
      {/* Faceted diagonal waves */}
      <path d="M180 250 L420 40 L420 250 Z" fill="#DDE4E2" fillOpacity="0.48" />
      <path d="M250 250 L420 110 L420 250 Z" fill="#D2DBD8" fillOpacity="0.45" />
      <path d="M90 250 L360 0 L420 0 L190 250 Z" fill="#FFFFFF" fillOpacity="0.28" />
      {/* Halftone dot matrix accent at bottom-right */}
      <g fill="#FFFFFF" fillOpacity="0.65">
        {Array.from({ length: 6 }).map((_, row) =>
          Array.from({ length: 10 }).map((__, col) => (
            <circle
              key={`${row}-${col}`}
              cx={322 + col * 9.5}
              cy={190 + row * 9.5}
              r={1.4 + row * 0.15}
            />
          ))
        )}
      </g>
    </svg>
  );
}

export function DigitalGift() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        throw new Error('Clipboard fallback');
      }
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.readOnly = true;
      textarea.style.position = 'fixed';
      textarea.style.top = '0';
      textarea.style.left = '0';
      textarea.style.opacity = '0';
      textarea.style.fontSize = '16px';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, value.length);
      try {
        document.execCommand('copy');
      } catch {
        // Ignore if copy is blocked by browser sandbox
      }
      document.body.removeChild(textarea);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2500);
    }
  };

  return (
    <section
      id="tanda-kasih"
      data-band="gift"
      className="relative w-full bg-[#FEFBF4] text-[#1E2D42] py-16 sm:py-24 px-5 border-t border-[#5B7480]/15 overflow-hidden"
    >
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1E2D42] tracking-wide">
            Amplop Digital
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#3E3A35] max-w-lg mx-auto leading-relaxed">
            &ldquo;Doa restu dan kehadiran Anda pada hari bahagia kami adalah
            anugerah terindah. Namun, jika Anda ingin memberikan hadiah berupa
            tanda kasih secara digital, dapat melalui tautan/rekening di bawah
            ini. Terimakasih&rdquo;
          </p>
        </motion.div>

        {/* Stacked Realistic ATM Bank Cards with alternating entrance & sheen */}
        <div className="mt-10 space-y-6 max-w-[440px] mx-auto">
          {invitationData.gifts.accounts.map((acc, index) => {
            const isCopied = copiedId === acc.id;
            const rawDigits = acc.accountNumber.replace(/\s+/g, '');
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={acc.id}
                initial={{
                  opacity: 0,
                  y: 22,
                  x: isEven ? -18 : 18,
                  rotate: isEven ? -1.1 : 1.1,
                }}
                whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.68,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative overflow-hidden rounded-[20px] px-5 py-5 sm:px-7 sm:py-7 text-left border border-[#E2E6E4] shadow-[0_14px_34px_rgba(30,45,66,0.09)]"
                style={{
                  background:
                    'linear-gradient(135deg, #FFFFFF 0%, #F7F8F7 55%, #E7ECEA 100%)',
                }}
              >
                <CardTextureOverlay />

                {/* Subtle diagonal specular sheen on reveal */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent animate-card-sheen"
                />

                <div className="relative z-10 flex flex-col justify-between min-h-[164px] sm:min-h-[190px]">
                  {/* Top Row: Bank Logo right-aligned */}
                  <div className="flex justify-end">
                    <BcaEmblemLogo />
                  </div>

                  {/* Middle Row: Gold EMV Chip */}
                  <div className="my-3">
                    <EmvGoldChip />
                  </div>

                  {/* Bottom Row: Account Holder + Number left, Salin button right */}
                  <div className="flex items-end justify-between gap-4 mt-2">
                    <div className="min-w-0">
                      <p className="text-base sm:text-lg font-semibold text-[#8E4F12] truncate">
                        {acc.accountHolder}
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-medium text-[#2B3338] tabular-nums tracking-wider">
                        {acc.accountNumber}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(acc.id, rawDigits)}
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-2 rounded-[8px] bg-[#6E7271] hover:bg-[#555958] active:scale-[0.97] text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2D42] transition-all duration-200 text-xs font-medium cursor-pointer whitespace-nowrap shadow-xs"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Gift Shipping Address */}
        {invitationData.gifts.shippingAddress && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-[440px] mx-auto rounded-[20px] bg-[#FFFFFF] border border-[#E2E6E4] p-5 sm:p-6 shadow-[0_10px_26px_rgba(30,45,66,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
              <MapPin
                className="w-5 h-5 text-[#8E4F12] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="font-serif text-base font-medium text-[#1E2D42]">
                  Alamat Pengiriman Kado
                </p>
                <p className="text-xs font-semibold text-[#8E4F12] mt-0.5">
                  {invitationData.gifts.shippingAddress.recipient}
                </p>
                <p className="text-xs text-[#4A6270] mt-0.5 leading-relaxed">
                  {invitationData.gifts.shippingAddress.address}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                handleCopy(
                  'shipping-address',
                  `${invitationData.gifts.shippingAddress.recipient} — ${invitationData.gifts.shippingAddress.address}`
                )
              }
              className="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-2 rounded-[8px] bg-[#6E7271] hover:bg-[#555958] active:scale-[0.97] text-[#FFFFFF] transition-all duration-200 text-xs font-medium cursor-pointer whitespace-nowrap"
            >
              {copiedId === 'shipping-address' ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Salin</span>
                </>
              )}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
