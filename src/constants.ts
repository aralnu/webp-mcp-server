export const DEFAULT_BREAKPOINTS = [320, 640, 768, 1024, 1280, 1536];

export const WEBP_OPTIONS = {
  quality: 82,
  effort: 6,
  alphaQuality: 100,
  smartSubsample: true,
} as const;

export const SUPPORTED_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".tif",
  ".tiff",
]);
