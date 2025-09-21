// src/mcp/client.ts

export function createMCPClient() {
  console.log("[MCP Client] Creating client...");
  return {
    async send(method: string, params: any) {
      console.log(`[MCP Client] Sending request: ${method}`, params);
      // Simulate async response
      await new Promise(resolve => setTimeout(resolve, 500));
      return { result: "success", method, params };
    }
  };
}
