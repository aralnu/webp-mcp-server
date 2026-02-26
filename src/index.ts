import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerConvertImageTool } from "./tools/convert-image.ts";

const server = new McpServer({
  name: "webp-mcp-server",
  version: "1.0.0",
});

registerConvertImageTool(server);

const transport = new StdioServerTransport();
await server.connect(transport);
