/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Cover } from './components/Cover';
import { Hero } from './components/Hero';
import { IslamicQuote } from './components/IslamicQuote';
import { ChildProfile } from './components/ChildProfile';
import { EventDetails } from './components/EventDetails';
import { Countdown } from './components/Countdown';
import { Gallery } from './components/Gallery';
import { RSVP } from './components/RSVP';
import { GuestWishes } from './components/GuestWishes';
import { DigitalGift } from './components/DigitalGift';
import { Closing } from './components/Closing';
import { MusicPlayer, MusicPlayerHandle } from './components/MusicPlayer';
import { GuestWishItem } from './data/invitation';

const WISHES_STORAGE_KEY = 'mihrab_khitan_wishes_v1';

function getGuestNameFromUrl(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('to');
    if (!raw) return null;
    const cleaned = raw.trim();
    return cleaned.length > 0 ? cleaned : null;
  } catch {
    return null;
  }
}

function loadStoredWishes(): GuestWishItem[] {
  try {
    const raw = localStorage.getItem(WISHES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const guestName = useMemo(() => getGuestNameFromUrl(), []);
  const musicPlayerRef = useRef<MusicPlayerHandle | null>(null);
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [wishes, setWishes] = useState<GuestWishItem[]>(() => loadStoredWishes());

  useEffect(() => {
    try {
      localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [wishes]);

  const handleOpenInvitation = () => {
    musicPlayerRef.current?.startFromGesture();
    setIsOpened(true);
    setIsMusicPlaying(true);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  const handleAddWish = (
    name: string,
    message: string,
    attendance?: 'hadir' | 'tidak_hadir'
  ) => {
    const newItem: GuestWishItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      message,
      attendance,
      createdAt: new Date().toISOString(),
    };
    setWishes((prev) => [newItem, ...prev]);
  };

  const handleRsvpSubmitted = (payload: {
    name: string;
    guestsCount: number;
    attendance: 'hadir' | 'tidak_hadir';
    message: string;
  }) => {
    if (payload.message) {
      handleAddWish(payload.name, payload.message, payload.attendance);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#F6F3EC] text-[#1E2D42] overflow-x-clip">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <Cover
              key="cover"
              guestName={guestName}
              onOpen={handleOpenInvitation}
            />
          ) : (
            <motion.main
              key="main-invitation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Hero />
              <IslamicQuote />
              <ChildProfile />
              <EventDetails />
              <Countdown />
              <Gallery />
              <RSVP
                defaultGuestName={guestName}
                onRsvpSubmitted={handleRsvpSubmitted}
              />
              <GuestWishes
                defaultGuestName={guestName}
                wishes={wishes}
                onAddWish={(name, message) => handleAddWish(name, message)}
              />
              <DigitalGift />
              <Closing />
            </motion.main>
          )}
        </AnimatePresence>

        <MusicPlayer
          ref={musicPlayerRef}
          isOpen={isOpened}
          isPlaying={isMusicPlaying}
          onTogglePlay={() => setIsMusicPlaying((prev) => !prev)}
        />
      </div>
    </MotionConfig>
  );
}
