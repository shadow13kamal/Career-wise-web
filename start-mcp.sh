#!/bin/bash
echo "Starting CareerWise Navigator MCP Server..."
echo ""
echo "The server will run on stdio and wait for MCP protocol messages."
echo "Press Ctrl+C to stop the server."
echo ""
npx tsx src/mcp/server.ts
