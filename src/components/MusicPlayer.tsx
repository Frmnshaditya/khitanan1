import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Disc3, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { invitationData } from '../data/invitation';

interface MusicPlayerProps {
  isOpen: boolean;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

function createAmbientSoundtrack() {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0.25;
  masterGain.connect(ctx.destination);

  const scale = [293.66, 349.23, 369.99, 440.0, 466.16, 554.37, 587.33];
  const pattern = [0, 3, 4, 3, 2, 0, 5, 3, 4, 2, 1, 0];
  let stepIndex = 0;
  let timerId: number | null = null;
  let active = false;

  const playPluck = (freq: number) => {
    if (!active || ctx.state !== 'running') return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + 2.4);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.8);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.value = 0.25;

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.9);
    harmonic.stop(now + 2.9);
  };

  return {
    async start() {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (active) return;
      active = true;
      playPluck(scale[pattern[stepIndex % pattern.length]]);
      stepIndex += 1;
      timerId = window.setInterval(() => {
        playPluck(scale[pattern[stepIndex % pattern.length]]);
        stepIndex += 1;
      }, 1450);
    },
    pause() {
      active = false;
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    },
    setVolume(val: number) {
      masterGain.gain.setTargetAtTime(val * 0.35, ctx.currentTime, 0.08);
    },
    destroy() {
      this.pause();
      if (ctx.state !== 'closed') {
        ctx.close().catch(() => {});
      }
    },
  };
}

export function MusicPlayer({
  isOpen,
  isPlaying,
  onTogglePlay,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ambientRef = useRef<ReturnType<typeof createAmbientSoundtrack>>(null);
  const [volume, setVolume] = useState(0.6);
  const volumeRef = useRef(0.6);
  const [showVolume, setShowVolume] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
  );

  const mp3Url = invitationData.music.mp3Url?.trim() ?? '';
  const hasMp3 = Boolean(mp3Url);
  const reffStart = Math.max(0, invitationData.music.reffStart ?? 0);
  const rawReffEnd = invitationData.music.reffEnd;
  const hasReffBounds =
    typeof rawReffEnd === 'number' && rawReffEnd > reffStart;
  const reffEnd = hasReffBounds ? rawReffEnd : undefined;

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  const clampToReffBounds = useCallback(
    (audio: HTMLAudioElement) => {
      if (audio.readyState < 1) return;
      if (audio.currentTime < reffStart - 0.05) {
        audio.currentTime = reffStart;
      } else if (reffEnd !== undefined && audio.currentTime >= reffEnd - 0.04) {
        audio.currentTime = reffStart;
      }
    },
    [reffStart, reffEnd]
  );

  const applyBoundaryEnvelope = useCallback(
    (audio: HTMLAudioElement) => {
      const baseVolume = volumeRef.current;
      if (!hasReffBounds || reffEnd === undefined) {
        audio.volume = baseVolume;
        return;
      }

      const fadeInDuration = 0.3;
      const fadeOutDuration = 0.45;
      const elapsed = audio.currentTime - reffStart;
      const remaining = reffEnd - audio.currentTime;

      let factor = 1;
      if (elapsed >= 0 && elapsed < fadeInDuration) {
        factor = Math.max(0.15, elapsed / fadeInDuration);
      } else if (remaining > 0 && remaining < fadeOutDuration) {
        factor = Math.max(0.15, remaining / fadeOutDuration);
      }

      audio.volume = Math.min(1, Math.max(0, baseVolume * factor));
    },
    [hasReffBounds, reffStart, reffEnd]
  );

  const shouldActivelyPlay = isOpen && isPlaying && !isTabHidden;
  const shouldActivelyPlayRef = useRef(shouldActivelyPlay);
  useEffect(() => {
    shouldActivelyPlayRef.current = shouldActivelyPlay;
  }, [shouldActivelyPlay]);

  // Initialize & preload audio element once so seeking to the reff on first tap is instant
  useEffect(() => {
    if (!hasMp3) return;

    const audio = new Audio(mp3Url);
    audio.preload = 'auto';
    audio.loop = !hasReffBounds;
    audio.volume = volumeRef.current;
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      if (reffStart > 0 && audio.duration > reffStart) {
        audio.currentTime = reffStart;
      }
    };

    const handleTimeUpdate = () => {
      clampToReffBounds(audio);
      applyBoundaryEnvelope(audio);
    };

    const handleSeeked = () => {
      clampToReffBounds(audio);
      applyBoundaryEnvelope(audio);
    };

    const handleEnded = () => {
      audio.currentTime = reffStart;
      if (shouldActivelyPlayRef.current) {
        audio.play().catch(() => {});
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('seeked', handleSeeked);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('seeked', handleSeeked);
      audio.removeEventListener('ended', handleEnded);
      audioRef.current = null;
    };
  }, [mp3Url, hasMp3, hasReffBounds, reffStart, reffEnd, clampToReffBounds, applyBoundaryEnvelope]);

  // Pause automatically when user leaves the browser tab; resume when returning
  useEffect(() => {
    const syncVisibility = () => {
      const hidden = document.visibilityState === 'hidden';
      setIsTabHidden(hidden);
      if (hidden) {
        audioRef.current?.pause();
        ambientRef.current?.pause();
      }
    };

    const handlePageHide = () => {
      setIsTabHidden(true);
      audioRef.current?.pause();
      ambientRef.current?.pause();
    };

    const handlePageShow = () => {
      setIsTabHidden(document.visibilityState === 'hidden');
    };

    document.addEventListener('visibilitychange', syncVisibility);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      document.removeEventListener('visibilitychange', syncVisibility);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  // Enforce exact reff playback & tight boundary guard interval while playing
  useEffect(() => {
    if (!shouldActivelyPlay) {
      audioRef.current?.pause();
      ambientRef.current?.pause();
      return;
    }

    if (hasMp3 && audioRef.current) {
      const audio = audioRef.current;

      const startAtReff = () => {
        clampToReffBounds(audio);
        applyBoundaryEnvelope(audio);
        audio.play().catch(() => {
          if (!ambientRef.current) {
            ambientRef.current = createAmbientSoundtrack();
          }
          ambientRef.current?.setVolume(volumeRef.current);
          ambientRef.current?.start();
        });
      };

      let onReady: (() => void) | null = null;
      if (audio.readyState >= 1) {
        startAtReff();
      } else {
        onReady = () => {
          if (onReady) {
            audio.removeEventListener('loadedmetadata', onReady);
            onReady = null;
          }
          if (shouldActivelyPlayRef.current) {
            startAtReff();
          }
        };
        audio.addEventListener('loadedmetadata', onReady);
      }

      // Tight 80ms boundary guard so the song never crosses reffEnd into the next verse
      const guardTimer = window.setInterval(() => {
        if (!audioRef.current || audioRef.current.paused) return;
        clampToReffBounds(audioRef.current);
        applyBoundaryEnvelope(audioRef.current);
      }, 80);

      return () => {
        if (onReady) {
          audio.removeEventListener('loadedmetadata', onReady);
        }
        window.clearInterval(guardTimer);
      };
    } else {
      if (!ambientRef.current) {
        ambientRef.current = createAmbientSoundtrack();
      }
      ambientRef.current?.setVolume(volumeRef.current);
      ambientRef.current?.start();
    }
  }, [shouldActivelyPlay, hasMp3, clampToReffBounds, applyBoundaryEnvelope]);

  useEffect(() => {
    if (audioRef.current) {
      applyBoundaryEnvelope(audioRef.current);
    }
    if (ambientRef.current) {
      ambientRef.current.setVolume(volume);
    }
  }, [volume, applyBoundaryEnvelope]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      ambientRef.current?.destroy();
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-[12px] bg-[#16233A]/92 backdrop-blur-md border border-[#C4A55F]/55 p-1.5 shadow-lg"
      aria-label="Pemutar Musik Undangan"
    >
      {showVolume && (
        <div className="flex items-center gap-2 pl-2.5 pr-1">
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Atur volume musik"
            className="w-20 accent-[#C4A55F] cursor-pointer"
          />
        </div>
      )}

      <button
        type="button"
        onClick={() => setShowVolume((prev) => !prev)}
        className="min-w-[40px] min-h-[40px] rounded-[8px] flex items-center justify-center text-[#D9C38C] hover:text-[#FFFFFF] transition-colors cursor-pointer"
        aria-label={showVolume ? 'Sembunyikan pengatur volume' : 'Atur volume'}
        title="Volume"
      >
        {volume === 0 ? (
          <VolumeX className="w-4 h-4" />
        ) : (
          <Volume2 className="w-4 h-4" />
        )}
      </button>

      <button
        type="button"
        onClick={onTogglePlay}
        className="relative min-w-[44px] min-h-[44px] rounded-[8px] flex items-center justify-center bg-[#1E2D42] border border-[#C4A55F]/50 text-[#F6F3EC] hover:bg-[#C4A55F] hover:text-[#16233A] transition-colors cursor-pointer"
        aria-label={isPlaying ? 'Jeda musik' : 'Putar musik'}
        title={isPlaying ? 'Jeda musik' : 'Putar musik'}
      >
        <Disc3
          className={`w-5 h-5 ${shouldActivelyPlay ? 'animate-gentle-spin' : ''}`}
          aria-hidden="true"
        />
        <span className="sr-only">
          {shouldActivelyPlay ? 'Musik sedang diputar' : 'Musik dijeda'}
        </span>
        <span
          className="absolute -bottom-0.5 -right-0.5 rounded-[4px] bg-[#16233A] border border-[#C4A55F]/60 p-0.5 text-[#D9C38C]"
          aria-hidden="true"
        >
          {isPlaying ? (
            <Pause className="w-2.5 h-2.5" />
          ) : (
            <Play className="w-2.5 h-2.5" />
          )}
        </span>
      </button>
    </div>
  );
}
