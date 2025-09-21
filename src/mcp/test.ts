
import { startServer } from "./server";
import { createMCPClient } from "./client";

async function main() {
  console.log("🚀 Script started");

  console.log("➡️ Starting MCP server...");
  await startServer();

  console.log("➡️ Creating MCP client...");
  const client = createMCPClient();

  console.log("➡️ Sending test request...");
  const res = await client.send("careerRecommendation", { name: "Keerthi" });

  console.log("📩 Response:", res);
}

main().catch(err => {
  console.error("❌ Error in test.ts:", err);
});
