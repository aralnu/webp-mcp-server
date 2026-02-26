import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ConvertImageSchema } from "../schemas/convert-image.ts";
import { convertImage } from "../services/sharp-service.ts";

export function registerConvertImageTool(server: McpServer) {
  server.registerTool(
    "convert_image",
    {
      title: "Convert Image to Responsive WebP",
      description:
        "Converts a source image into multiple responsive WebP variants at specified breakpoints. " +
        "Generates optimized WebP files named {originalName}-w{width}.webp in the output directory. " +
        "Skips breakpoints larger than the original image width.",
      inputSchema: ConvertImageSchema,
      annotations: {
        readOnlyHint: false,
        destructiveHint: false,
        openWorldHint: false,
      },
    },
    async (args) => {
      try {
        const result = await convertImage(args);

        if (result.files.length === 0) {
          return {
            content: [
              {
                type: "text" as const,
                text: `No files generated. The source image (${result.originalWidth}x${result.originalHeight}) is smaller than all requested breakpoints.`,
              },
            ],
          };
        }

        const summary = result.files
          .map(
            (f) =>
              `  ${f.path} (${f.width}px, ${(f.size / 1024).toFixed(1)} KB)`,
          )
          .join("\n");

        return {
          content: [
            {
              type: "text" as const,
              text: [
                `Converted ${result.files.length} responsive WebP variant(s)`,
                `Source: ${result.originalWidth}x${result.originalHeight}`,
                `Output:`,
                summary,
              ].join("\n"),
            },
          ],
        };
      } catch (error) {
        const message =
          error instanceof Error ? error.message : String(error);
        return {
          content: [{ type: "text" as const, text: message }],
          isError: true,
        };
      }
    },
  );
}
