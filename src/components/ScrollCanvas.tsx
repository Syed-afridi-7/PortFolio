"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import { CHAPTERS } from "@/data/portfolio";
import {
  DESKTOP_SEQUENCE,
  MOBILE_SEQUENCE,
  POSTER_PATH,
  formatFramePath,
  getNearestLoadedFrame,
  progressToFrameIndex,
} from "@/lib/scrollSync";

export interface ScrollCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeChapterIndex: number;
  reducedMotion: boolean;
  onPreloadProgress: (percent: number) => void;
  onInitialReady: () => void;
}

const PHASE_ONE_COUNT = 45;
const LAZY_BATCH_SIZE = 6;
const INTERLEAVE_STRIDE = 4;

export function ScrollCanvas({
  scrollProgressRef,
  activeChapterIndex,
  reducedMotion,
  onPreloadProgress,
  onInitialReady,
}: ScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hasFirstFrame, setHasFirstFrame] = useState(false);

  const reducedMotionRef = useRef(reducedMotion);
  const activeChapterIndexRef = useRef(activeChapterIndex);
  const onPreloadProgressRef = useRef(onPreloadProgress);
  const onInitialReadyRef = useRef(onInitialReady);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
    activeChapterIndexRef.current = activeChapterIndex;
    onPreloadProgressRef.current = onPreloadProgress;
    onInitialReadyRef.current = onInitialReady;
  }, [reducedMotion, activeChapterIndex, onPreloadProgress, onInitialReady]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    let readyFired = false;
    let firstFrameNotified = false;

    const isMobileSequence = window.innerWidth < 768;
    const totalFrames = isMobileSequence
      ? MOBILE_SEQUENCE.totalFrames
      : DESKTOP_SEQUENCE.totalFrames;
    const phase1Target = Math.min(PHASE_ONE_COUNT, totalFrames);

    const frames: Array<HTMLImageElement | null> = new Array(totalFrames).fill(
      null
    );
    const loadedFlags = new Uint8Array(totalFrames);
    const inFlightImages = new Set<HTMLImageElement>();

    let lastDrawnIdx = -1;
    let needsResizeRedraw = true;
    let cssWidth = window.innerWidth;
    let cssHeight = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncCanvasSize = () => {
      cssWidth = window.innerWidth;
      cssHeight = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round(cssWidth * dpr));
      const targetH = Math.max(1, Math.round(cssHeight * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      needsResizeRedraw = true;
    };

    syncCanvasSize();
    window.addEventListener("resize", syncCanvasSize, { passive: true });

    const drawFrame = (img: HTMLImageElement) => {
      if (cssWidth <= 0 || cssHeight <= 0) return;
      if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;

      const focalX = cssWidth < 768 ? 0.68 : 0.62;
      const focalY = 0.5;
      const scale = Math.max(
        cssWidth / img.naturalWidth,
        cssHeight / img.naturalHeight
      );
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const dx = (cssWidth - drawW) * focalX;
      const dy = (cssHeight - drawH) * focalY;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#050507";
      ctx.fillRect(0, 0, cssWidth, cssHeight);
      ctx.drawImage(img, dx, dy, drawW, drawH);

      if (!firstFrameNotified) {
        firstFrameNotified = true;
        setHasFirstFrame(true);
      }
    };

    const loadSingleFrame = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }

        const img = new Image();
        img.decoding = "async";
        inFlightImages.add(img);
        let settled = false;

        const finish = () => {
          if (settled) return;
          settled = true;
          img.onload = null;
          img.onerror = null;
          inFlightImages.delete(img);
          resolve();
        };

        img.onload = async () => {
          if (cancelled) {
            finish();
            return;
          }
          try {
            if (typeof img.decode === "function") {
              await img.decode();
            }
          } catch {
            // Fallback: naturalWidth check below handles decoded readiness cleanly.
          }

          if (!cancelled && img.naturalWidth > 0) {
            frames[index] = img;
            loadedFlags[index] = 1;
          }
          finish();
        };

        img.onerror = () => {
          finish();
        };

        img.src = formatFramePath(index, isMobileSequence);
      });
    };

    const runBatchedLoads = async (indices: number[], batchSize: number) => {
      for (let i = 0; i < indices.length; i += batchSize) {
        if (cancelled) return;
        const batch = indices.slice(i, i + batchSize);
        await Promise.all(batch.map((frameIdx) => loadSingleFrame(frameIdx)));
      }
    };

    const preloadAllFrames = async () => {
      let settledPhase1 = 0;
      const phase1Promises: Array<Promise<void>> = [];

      for (let i = 0; i < phase1Target; i++) {
        const promise = loadSingleFrame(i).then(() => {
          if (cancelled) return;
          settledPhase1 += 1;
          const pct = Math.min(
            100,
            Math.round((settledPhase1 / Math.max(1, phase1Target)) * 100)
          );
          onPreloadProgressRef.current(pct);
        });
        phase1Promises.push(promise);
      }

      await Promise.all(phase1Promises);

      if (cancelled) return;

      onPreloadProgressRef.current(100);
      if (!readyFired) {
        readyFired = true;
        onInitialReadyRef.current();
      }

      // Phase 2: interleaved stride-4 wave first, then fill remaining frames in small batches.
      const strideWave: number[] = [];
      const fillWave: number[] = [];

      for (let i = phase1Target; i < totalFrames; i++) {
        if ((i - phase1Target) % INTERLEAVE_STRIDE === 0) {
          strideWave.push(i);
        } else {
          fillWave.push(i);
        }
      }

      await runBatchedLoads(strideWave, LAZY_BATCH_SIZE);
      if (cancelled) return;
      await runBatchedLoads(fillWave, LAZY_BATCH_SIZE);
    };

    void preloadAllFrames();

    const tick = () => {
      if (cancelled) return;

      let targetIdx: number;
      if (reducedMotionRef.current) {
        const safeChapterIdx = Math.min(
          CHAPTERS.length - 1,
          Math.max(0, activeChapterIndexRef.current)
        );
        const chapter = CHAPTERS[safeChapterIdx];
        targetIdx = progressToFrameIndex(
          (chapter.scrollStart + chapter.scrollEnd) / 2,
          totalFrames
        );
      } else {
        targetIdx = progressToFrameIndex(scrollProgressRef.current, totalFrames);
      }

      const resolvedIdx = getNearestLoadedFrame(targetIdx, loadedFlags);

      if (
        resolvedIdx !== -1 &&
        (resolvedIdx !== lastDrawnIdx || needsResizeRedraw)
      ) {
        const frameImg = frames[resolvedIdx];
        if (frameImg) {
          drawFrame(frameImg);
          lastDrawnIdx = resolvedIdx;
          needsResizeRedraw = false;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncCanvasSize);
      for (const img of inFlightImages) {
        img.onload = null;
        img.onerror = null;
      }
      inFlightImages.clear();
    };
  }, [scrollProgressRef]);

  return (
    <>
      {/* Raw <img> gives instant first-paint poster fallback before frame 0 draws */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={POSTER_PATH}
        alt=""
        aria-hidden="true"
        className={`fixed inset-0 w-full h-full z-0 pointer-events-none select-none object-cover object-[68%_center] md:object-[62%_center] transition-opacity duration-300 ${
          hasFirstFrame ? "opacity-0" : "opacity-100"
        }`}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`fixed inset-0 w-full h-full z-0 pointer-events-none transition-opacity duration-200 ${
          hasFirstFrame ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
