import { CHAPTERS, INIS_CRAFT, type ChapterAct } from "@/data/portfolio";

export interface FrameSequenceConfig {
  readonly totalFrames: number;
  readonly basePath: string;
  readonly prefix: string;
  readonly extension: string;
  readonly padLength: number;
}

export const DESKTOP_SEQUENCE: FrameSequenceConfig = {
  totalFrames: 300,
  basePath: "/frames",
  prefix: "frame_",
  extension: "webp",
  padLength: 4,
};

export const MOBILE_SEQUENCE: FrameSequenceConfig = {
  totalFrames: 225,
  basePath: "/frames-mobile",
  prefix: "frame_",
  extension: "webp",
  padLength: 4,
};

export const POSTER_PATH = "/poster.webp";

export interface ScrollSegment {
  readonly scrollStart: number;
  readonly scrollEnd: number;
  readonly videoStart: number;
  readonly videoEnd: number;
}

/**
 * Piecewise scroll-to-video choreography:
 * - 0.00 -> 0.22 => 0.0%  -> 21.7% (0..3.25s, Floating Gown)
 * - 0.22 -> 0.48 => 21.7% -> 65.0% (3.25..9.75s, Sweeping Satin Rotation)
 * - 0.48 -> 0.74 => 65.0% -> 88.3% (9.75..13.25s, Glowing Cyan 3D CAD Wireframe)
 * - 0.74 -> 0.92 => 88.3% -> 99.3% (13.25..14.9s, Handcrafted Floral & Chenille Bloom)
 * - 0.92 -> 1.00 => 99.3% -> 100%  (holds smoothly on final frame)
 */
export const SCROLL_SEGMENTS: readonly ScrollSegment[] = [
  { scrollStart: 0.0, scrollEnd: 0.22, videoStart: 0.0, videoEnd: 0.217 },
  { scrollStart: 0.22, scrollEnd: 0.48, videoStart: 0.217, videoEnd: 0.65 },
  { scrollStart: 0.48, scrollEnd: 0.74, videoStart: 0.65, videoEnd: 0.883 },
  { scrollStart: 0.74, scrollEnd: 0.92, videoStart: 0.883, videoEnd: 0.993 },
  { scrollStart: 0.92, scrollEnd: 1.0, videoStart: 0.993, videoEnd: 1.0 },
];

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Converts 0-based frame index (`0 .. totalFrames - 1`) to 1-based asset path:
 * `/frames/frame_0001.webp` (desktop) or `/frames-mobile/frame_0001.webp` (mobile).
 */
export function formatFramePath(index: number, isMobile = false): string {
  const config = isMobile ? MOBILE_SEQUENCE : DESKTOP_SEQUENCE;
  const safeIndex = Math.min(
    config.totalFrames - 1,
    Math.max(0, Math.round(Number.isFinite(index) ? index : 0))
  );
  const fileNumber = String(safeIndex + 1).padStart(config.padLength, "0");
  return `${config.basePath}/${config.prefix}${fileNumber}.${config.extension}`;
}

/**
 * Maps normalized scroll progress [0..1] to normalized video timeline [0..1]
 * using the piecewise act choreography.
 */
export function progressToVideoRatio(progress: number): number {
  const p = clamp01(progress);

  for (let i = 0; i < SCROLL_SEGMENTS.length; i++) {
    const seg = SCROLL_SEGMENTS[i];
    if (p <= seg.scrollEnd || i === SCROLL_SEGMENTS.length - 1) {
      const span = seg.scrollEnd - seg.scrollStart;
      const localT = span > 0 ? clamp01((p - seg.scrollStart) / span) : 0;
      return seg.videoStart + localT * (seg.videoEnd - seg.videoStart);
    }
  }

  return 1;
}

/**
 * Maps normalized scroll progress [0..1] to a 0-based frame index `[0 .. totalFrames - 1]`.
 */
export function progressToFrameIndex(
  progress: number,
  totalFrames: number
): number {
  if (!Number.isFinite(totalFrames) || totalFrames <= 1) return 0;
  const maxIndex = Math.floor(totalFrames) - 1;
  const videoRatio = progressToVideoRatio(progress);
  return Math.min(maxIndex, Math.max(0, Math.round(videoRatio * maxIndex)));
}

/**
 * Finds the nearest already-loaded frame index if `targetIndex` is not yet decoded.
 * Searches outward, favoring the earlier frame on distance ties so forward scrubbing never jumps ahead.
 * Returns `-1` when no frame is loaded yet.
 */
export function getNearestLoadedFrame(
  targetIndex: number,
  loadedFlags: ArrayLike<boolean | number>
): number {
  const length = loadedFlags.length;
  if (length <= 0) return -1;

  const clamped = Math.min(
    length - 1,
    Math.max(0, Math.round(Number.isFinite(targetIndex) ? targetIndex : 0))
  );

  if (Boolean(loadedFlags[clamped])) return clamped;

  for (let offset = 1; offset < length; offset++) {
    const prev = clamped - offset;
    if (prev >= 0 && Boolean(loadedFlags[prev])) return prev;

    const next = clamped + offset;
    if (next < length && Boolean(loadedFlags[next])) return next;
  }

  return -1;
}

/**
 * Returns the active portfolio chapter act for a normalized scroll progress `[0..1]`.
 */
export function getActiveChapter(progress: number): ChapterAct {
  const p = clamp01(progress);
  for (let i = 0; i < CHAPTERS.length; i++) {
    const chapter = CHAPTERS[i];
    if (p < chapter.scrollEnd || i === CHAPTERS.length - 1) {
      return chapter;
    }
  }
  return CHAPTERS[0];
}

export interface OrderDmPayload {
  readonly collection: string;
  readonly variant: string;
  readonly palette?: string;
  readonly quantity?: number;
  readonly customNotes?: string;
}

/**
 * Formats a ready-to-copy Instagram DM inquiry for Inis Craft Store (@inis_craft_store).
 */
export function formatOrderDmMessage(payload: OrderDmPayload): string {
  const lines: string[] = [
    `Hi ${INIS_CRAFT.handle}! ♡ I'd love to place an order from ${INIS_CRAFT.brandName}:`,
    `• Collection: ${payload.collection}`,
    `• Design / Variant: ${payload.variant}`,
  ];

  if (payload.palette && payload.palette.trim().length > 0) {
    lines.push(`• Color Palette: ${payload.palette.trim()}`);
  }

  if (payload.quantity && payload.quantity > 1) {
    lines.push(`• Quantity: ${payload.quantity}`);
  }

  if (payload.customNotes && payload.customNotes.trim().length > 0) {
    lines.push(`• Custom Notes: ${payload.customNotes.trim()}`);
  }

  lines.push("• Payment: Online payment (no COD acknowledged)");
  lines.push("Please share availability, pricing & UPI/payment details. Thank you!");

  return lines.join("\n");
}
