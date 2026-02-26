import { z } from "zod";
import { DEFAULT_BREAKPOINTS } from "../constants.ts";

export const ConvertImageSchema = z
  .object({
    inputPath: z
      .string()
      .min(1, "inputPath is required")
      .startsWith("/", "inputPath must be an absolute path"),
    outputDir: z
      .string()
      .min(1, "outputDir is required")
      .startsWith("/", "outputDir must be an absolute path"),
    sizes: z
      .array(z.number().int().min(1).max(7680))
      .default(DEFAULT_BREAKPOINTS)
      .describe("Breakpoint widths in pixels"),
    quality: z
      .number()
      .int()
      .min(0)
      .max(100)
      .default(82)
      .describe("WebP quality (0-100)"),
    effort: z
      .number()
      .int()
      .min(0)
      .max(6)
      .default(6)
      .describe("Compression effort (0-6, 6 = best compression)"),
  })
  .strict();
