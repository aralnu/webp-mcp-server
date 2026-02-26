# Changelog

All notable changes to this project are documented in this file.

## [1.0.0] - 2026-02-26

### Added

- MCP server with stdio transport using `@modelcontextprotocol/sdk` v1.27.1.
- `convert_image` tool: converts source images to responsive WebP variants at configurable breakpoints.
- Zod-based input validation with strict schemas (absolute paths, size limits, quality/effort ranges).
- Sharp-based image processing with WebP optimization (quality 82, effort 6, smart subsample).
- Supported input formats: PNG, JPG/JPEG, WebP, TIF/TIFF.
- Default breakpoints: 320, 640, 768, 1024, 1280, 1536px.
- Tool annotations: readOnlyHint=false, destructiveHint=false, openWorldHint=false.
- Structured error responses with `isError: true` for LLM recovery.
- Project documentation: `REQUIREMENTS.md`, `PENDING_CHANGES.md`, `CHANGELOG.md`.
