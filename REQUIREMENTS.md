# Requirements

## Overview

An MCP (Model Context Protocol) server that converts images into responsive WebP variants at multiple breakpoints. Designed to be used by coding agents (Claude Desktop, Cursor, VS Code Copilot, etc.) so they can seamlessly add AI-generated images to web projects as optimized, responsive WebP files.

## Architecture

### Transport

- **stdio** (standard input/output) -- the server is spawned as a child process by the coding agent.
- No HTTP server, no authentication, no network concerns.
- stdout is reserved for JSON-RPC messages; all logging goes to stderr via `console.error()`.

### SDK & Runtime

- **Runtime**: Bun
- **MCP SDK**: `@modelcontextprotocol/sdk` v1.x (stable)
- **Validation**: `zod` for input schema validation
- **Image processing**: `sharp`

### Project Structure

```
webp-mcp-server/
  src/
    index.ts            # Entry point: server init, tool registration, stdio transport
    tools/
      convert-image.ts  # MCP tool registration for convert_image
    schemas/
      convert-image.ts  # Zod validation schema for tool input
    services/
      sharp-service.ts  # Image processing logic (sharp wrapper)
    types.ts            # Shared TypeScript types/interfaces
    constants.ts        # Default breakpoints, WebP options, supported extensions
  package.json
  tsconfig.json
  README.md
  REQUIREMENTS.md
  PENDING_CHANGES.md
  CHANGELOG.md
```

## Tool: `convert_image`

### Purpose

Receives a source image and an output directory, generates responsive WebP variants at specified breakpoints, and returns a summary of all generated files.

### Parameters

| Parameter   | Type     | Required | Default                          | Description                          |
|-------------|----------|----------|----------------------------------|--------------------------------------|
| `inputPath` | string   | yes      | --                               | Absolute path to the source image    |
| `outputDir` | string   | yes      | --                               | Absolute path to the target folder   |
| `sizes`     | number[] | no       | [320, 640, 768, 1024, 1280, 1536] | Breakpoint widths in pixels          |
| `quality`   | number   | no       | 82                               | WebP quality (0-100)                 |
| `effort`    | number   | no       | 6                                | Compression effort (0-6, 6 = best)   |

### Tool Annotations

- `readOnlyHint`: false (creates files on disk)
- `destructiveHint`: false (creates new files, does not delete existing ones)
- `openWorldHint`: false (operates only on local filesystem)

### Behavior

1. Validate that `inputPath` exists and has a supported extension (.png, .jpg, .jpeg, .webp, .tif, .tiff).
2. Read image metadata to get original dimensions.
3. Create `outputDir` if it does not exist.
4. For each breakpoint in `sizes`:
   - Skip if breakpoint > original image width.
   - Resize to breakpoint width (maintain aspect ratio, no upscaling).
   - Convert to WebP with the specified quality and effort settings.
   - Write to `outputDir` as `{originalName}-w{breakpoint}.webp`.
5. Return a structured response listing all generated files with their paths, widths, and file sizes.

### Error Handling

- Return `isError: true` for recoverable errors (file not found, unsupported format, unreadable image) so the LLM can react.
- Validate all inputs with Zod `.strict()` schemas before processing.

## Supported Input Formats

- `.png`
- `.jpg` / `.jpeg`
- `.webp`
- `.tif` / `.tiff`

## WebP Output Defaults

- Quality: 82 (good balance for web)
- Effort: 6 (best compression, slower)
- Alpha quality: 100 (preserve transparent edges)
- Smart subsample: enabled

## Security

- Validate that `inputPath` exists and is a supported image format.
- Validate that `outputDir` is a writable location.
- Use absolute paths; reject relative paths.
- Never log file contents or sensitive paths to stdout.

## Out of Scope

- HTTP/Streamable HTTP transport (can be added later)
- Authentication / OAuth
- Docker containerization
- Multi-tenancy / session management
- MCP Resources or Prompts (tool-only server)
- Logging framework (console.error is sufficient)
