import { useEffect, useState } from 'react';
import { FEATURED_PROJECTS } from '../data/portfolio';

const blobUrlCache = new Map<string, string>();
const inFlightCache = new Map<string, Promise<string>>();
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

/** Fetches a reel MP4 into an in-memory Blob URL so hover & modal playback start in 0ms without re-buffering. */
export function prefetchReel(url: string): Promise<string> {
  const existing = blobUrlCache.get(url);
  if (existing) return Promise.resolve(existing);

  const pending = inFlightCache.get(url);
  if (pending) return pending;

  const task = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.blob();
    })
    .then((blob) => {
      const objectUrl = URL.createObjectURL(blob);
      blobUrlCache.set(url, objectUrl);
      inFlightCache.delete(url);
      notify();
      return objectUrl;
    })
    .catch(() => {
      inFlightCache.delete(url);
      return url;
    });

  inFlightCache.set(url, task);
  return task;
}

/** Progressively warms all showreel MP4s two at a time in priority order. */
export async function warmAllReels(urls: string[] = FEATURED_PROJECTS.map((p) => p.reelUrl)) {
  const concurrency = 2;
  let index = 0;

  async function worker() {
    while (index < urls.length) {
      const current = urls[index++];
      await prefetchReel(current);
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, () => worker()));
}

/** React hook returning the zero-latency Blob URL once warmed, or the faststart MP4 URL immediately. */
export function useResolvedReelSrc(url?: string): { src: string; isCached: boolean } {
  const [, setTick] = useState(0);

  useEffect(() => {
    const onUpdate = () => setTick((t) => t + 1);
    listeners.add(onUpdate);
    return () => {
      listeners.delete(onUpdate);
    };
  }, []);

  useEffect(() => {
    if (url && !blobUrlCache.has(url)) {
      prefetchReel(url);
    }
  }, [url]);

  if (!url) return { src: '', isCached: false };
  const cached = blobUrlCache.get(url);
  return { src: cached ?? url, isCached: Boolean(cached) };
}
