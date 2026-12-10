"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { FaSpotify } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { useI18n } from "@/components/Providers";
import { Critter } from "@/components/Critter";
import { loadSpotifyApi, setPlaying, useMusicPlaying, type SpotifyController } from "@/components/musicStore";

// Playlists offered in the player. Swap or add your own Spotify playlist IDs here.
export const PLAYLISTS = [
  { key: "punjabi", label: "Punjabi 🔥", id: "37i9dQZF1DWXVJK4aT7pmk" }, // Hot Hits Punjabi (Spotify)
  { key: "punjabi101", label: "Punjabi 101", id: "37i9dQZF1DX5cZuAHLNjGz" }, // Punjabi 101 (Spotify)
  { key: "lofi", label: "Lofi", id: "37i9dQZF1DWWQRwui0ExPn" }, // lofi beats (Spotify)
] as const;

const embedUrl = (id: string) => `https://open.spotify.com/embed/playlist/${id}?utm_source=generator&theme=0`;

/**
 * Spotify embed with playlist chips to switch between moods. It uses Spotify's
 * iFrame API so the page knows when a song is playing (and the pandas can dance).
 * Falls back to a plain embed if that API can't load.
 */
export const SpotifyPlayer = ({ height = 152, className = "" }: { height?: number; className?: string }) => {
  const [current, setCurrent] = useState<(typeof PLAYLISTS)[number]["key"]>(PLAYLISTS[0].key);
  const playlist = PLAYLISTS.find((p) => p.key === current) ?? PLAYLISTS[0];
  const playerId = useId();
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<SpotifyController | null>(null);
  const [fallback, setFallback] = useState(false);
  const firstUri = useRef(`spotify:playlist:${playlist.id}`);

  // create the controller once
  useEffect(() => {
    let cancelled = false;
    loadSpotifyApi()
      .then((api) => {
        if (cancelled || !host.current) return;
        const mount = document.createElement("div");
        host.current.appendChild(mount);
        api.createController(mount, { uri: firstUri.current, width: "100%", height }, (c) => {
          if (cancelled) return c.destroy();
          controller.current = c;
          c.addListener("playback_update", (e) => setPlaying(playerId, !e.data.isPaused));
          const frame = host.current?.querySelector("iframe");
          if (frame) {
            frame.className = "block rounded-xl border-0";
            frame.title = "Spotify player";
            frame.setAttribute("allow", "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture");
          }
        });
      })
      .catch(() => !cancelled && setFallback(true));
    return () => {
      cancelled = true;
      controller.current?.destroy();
      controller.current = null;
      setPlaying(playerId, false);
    };
  }, [height, playerId]);

  // switch playlists
  useEffect(() => {
    const uri = `spotify:playlist:${playlist.id}`;
    if (controller.current && uri !== firstUri.current) {
      firstUri.current = uri;
      setPlaying(playerId, false);
      controller.current.loadUri(uri);
    }
  }, [playlist.id, playerId]);

  return (
    <div className={className}>
      <div role="tablist" className="flex flex-wrap gap-1.5 mb-2">
        {PLAYLISTS.map((p) => (
          <button
            key={p.key}
            role="tab"
            aria-selected={p.key === current}
            onClick={() => setCurrent(p.key)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
              p.key === current ? "bg-[#1DB954] text-black" : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      {fallback ? (
        <iframe
          key={playlist.id}
          title={`Spotify playlist: ${playlist.label}`}
          src={embedUrl(playlist.id)}
          width="100%"
          height={height}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="block rounded-xl border-0"
        />
      ) : (
        <div ref={host} className="rounded-xl overflow-hidden bg-white/5" style={{ minHeight: height }} />
      )}
    </div>
  );
};

/** Wraps a panda so it dances (arms up, bouncing) while any song is playing. */
export const DancingPanda = ({ variant, size, idleMood = "idle" as const, className = "" }: { variant: number; size: number; idleMood?: "idle" | "sleep"; className?: string }) => {
  const playing = useMusicPlaying();
  return (
    <div className={`${playing ? "panda-dance" : ""} ${className}`}>
      <Critter variant={variant} size={size} mood={playing ? "cheer" : idleMood} />
    </div>
  );
};

/** Bars bounce only while a song is actually playing. */
export const Equalizer = ({ bars = 4, className = "" }: { bars?: number; className?: string }) => {
  const playing = useMusicPlaying();
  return (
  <span aria-hidden className={`inline-flex items-end gap-[3px] h-4 ${className}`}>
    {Array.from({ length: bars }).map((_, i) => (
      <span
        key={i}
        className={`w-[3px] h-full rounded-full bg-current origin-bottom ${playing ? "animate-eq" : "scale-y-[0.35]"}`}
        style={{ animationDelay: `${i * 0.15}s`, animationDuration: `${0.8 + (i % 3) * 0.2}s` }}
      />
    ))}
  </span>
  );
};

/** Floating "now vibing" pill that expands into a Spotify player. */
export const MusicDock = () => {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();
  const playing = useMusicPlaying();
  return (
    <div className="fixed bottom-4 start-4 z-40">
      {/* a little dancer pops up on the pill while music plays */}
      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            className="absolute -top-[46px] end-3 pointer-events-none"
          >
            <DancingPanda variant={2} size={36} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-3 w-[320px] max-w-[calc(100vw-2rem)] rounded-2xl overflow-hidden shadow-2xl outline outline-1 outline-white/10 bg-gray-800 p-2"
          >
            <SpotifyPlayer />
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-expanded={open}
        aria-label="Spotify"
        className="inline-flex items-center gap-2.5 rounded-full ps-2 pe-4 py-2 bg-gray-800/90 backdrop-blur outline outline-1 outline-white/15 shadow-lg text-sm font-semibold"
      >
        <span className="relative grid place-items-center size-8 rounded-full bg-[#1DB954] text-black">
          {open ? <FiX /> : <FaSpotify className="text-lg animate-spin-slow" />}
        </span>
        <span className="hidden sm:inline">{t.about.nowPlaying}</span>
        <Equalizer className="text-emerald-300" />
      </motion.button>
    </div>
  );
};
