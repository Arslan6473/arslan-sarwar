"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny global "is a song playing?" store. Every Spotify player on the page reports
 * into it, and any panda can subscribe to dance while music is on.
 */
const playing = new Set<string>();
const listeners = new Set<() => void>();

export const setPlaying = (playerId: string, isPlaying: boolean) => {
  const had = playing.has(playerId);
  if (isPlaying === had) return;
  if (isPlaying) playing.add(playerId);
  else playing.delete(playerId);
  listeners.forEach((l) => l());
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useMusicPlaying = () =>
  useSyncExternalStore(
    subscribe,
    () => playing.size > 0,
    () => false
  );

/* ---------- Spotify iFrame API loader ---------- */

export type SpotifyController = {
  loadUri: (uri: string) => void;
  destroy: () => void;
  addListener: (event: "playback_update" | "ready", cb: (e: { data: { isPaused: boolean } }) => void) => void;
};
export type SpotifyIFrameAPI = {
  createController: (
    el: HTMLElement,
    options: { uri: string; width?: string | number; height?: string | number },
    cb: (controller: SpotifyController) => void
  ) => void;
};

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void;
  }
}

let apiPromise: Promise<SpotifyIFrameAPI> | null = null;

export const loadSpotifyApi = () => {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise<SpotifyIFrameAPI>((resolve, reject) => {
    window.onSpotifyIframeApiReady = (api) => resolve(api);
    const s = document.createElement("script");
    s.src = "https://open.spotify.com/embed/iframe-api/v1";
    s.async = true;
    s.onerror = () => {
      apiPromise = null;
      reject(new Error("Spotify iFrame API failed to load"));
    };
    document.body.appendChild(s);
  });
  return apiPromise;
};
