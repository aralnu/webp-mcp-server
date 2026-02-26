import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { SUPPORTED_EXTENSIONS, WEBP_OPTIONS } from "../constants.ts";
import type { ConvertImageInput, ConversionResult, GeneratedFile } from "../types.ts";

export async function convertImage(input: ConvertImageInput): Promise<ConversionResult> {
  const ext = path.extname(input.inputPath).toLowerCase();
  if (!SUPPORTED_EXTENSIONS.has(ext)) {
    throw new Error(
      `Unsupported format "${ext}". Supported: ${[...SUPPORTED_EXTENSIONS].join(", ")}`,
    );
  }

  await fs.access(input.inputPath, fs.constants.R_OK).catch(() => {
    throw new Error(`Input file not found or not readable: ${input.inputPath}`);
  });

  const img = sharp(input.inputPath, { failOn: "none" });
  const meta = await img.metadata();

  if (!meta.width || !meta.height) {
    throw new Error(`Could not read image dimensions: ${input.inputPath}`);
  }

  await fs.mkdir(input.outputDir, { recursive: true });

  const baseName = path.basename(input.inputPath, ext);
  const sizes = [...input.sizes!].sort((a, b) => a - b);
  const files: GeneratedFile[] = [];

  const webpOptions = {
    ...WEBP_OPTIONS,
    quality: input.quality ?? WEBP_OPTIONS.quality,
    effort: input.effort ?? WEBP_OPTIONS.effort,
  };

  for (const width of sizes) {
    if (width > meta.width) continue;

    const outPath = path.join(input.outputDir, `${baseName}-w${width}.webp`);

    await sharp(input.inputPath, { failOn: "none" })
      .resize({ width, withoutEnlargement: true, fit: "inside" })
      .webp(webpOptions)
      .toFile(outPath);

    const stat = await fs.stat(outPath);
    files.push({ path: outPath, width, size: stat.size });
  }

  return {
    originalWidth: meta.width,
    originalHeight: meta.height,
    files,
  };
}
