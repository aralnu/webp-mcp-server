# Pending Changes

## Phase 1: Initial Build

- [x] Install dependencies (`@modelcontextprotocol/sdk`, `zod`, `sharp`)
- [x] Create project structure (`src/`, subdirectories)
- [x] Implement `src/constants.ts` (breakpoints, WebP options, supported extensions)
- [x] Implement `src/types.ts` (shared types/interfaces)
- [x] Implement `src/schemas/convert-image.ts` (Zod input schema)
- [x] Implement `src/services/sharp-service.ts` (image processing logic)
- [x] Implement `src/tools/convert-image.ts` (MCP tool registration)
- [x] Implement `src/index.ts` (server init, stdio transport)
- [x] Update `package.json` with scripts and metadata
- [x] Smoke test: run server and verify tool listing + end-to-end conversion

## Phase 2: Future Enhancements

- [ ] Add Streamable HTTP transport option
- [ ] Add batch conversion tool (multiple images at once)
- [ ] Add configurable output naming patterns
- [ ] Add unit tests
