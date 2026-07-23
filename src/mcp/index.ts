/**
 * Model Context Protocol (MCP) Server Implementation.
 * Exposes Warborn OS Tools, Prompts, and Resources over MCP.
 * @module @warborn/gateway/mcp
 */

import { WarbornSDK } from '@warborn/sdk';

export class WarbornMCPServer {
  constructor(private readonly sdk: WarbornSDK) {}

  public getCapabilities() {
    return {
      tools: { listChanged: true },
      prompts: { listChanged: true },
      resources: { subscribe: true },
    };
  }

  public listTools() {
    return [
      {
        name: 'warborn_brain_plan',
        description: 'Decompose high-level goal using Warborn Brain',
        inputSchema: {
          type: 'object',
          properties: { goal: { type: 'string' } },
          required: ['goal'],
        },
      },
      {
        name: 'warborn_memory_search',
        description: 'Search Warborn OS vector memories',
        inputSchema: {
          type: 'object',
          properties: { query: { type: 'string' } },
          required: ['query'],
        },
      },
    ];
  }

  public async callTool(name: string, args: any) {
    if (name === 'warborn_brain_plan') {
      return this.sdk.brain.plan(args.goal);
    }
    if (name === 'warborn_memory_search') {
      return this.sdk.memory.search(args.query);
    }
    throw new Error(`MCP Tool "${name}" not found.`);
  }
}
