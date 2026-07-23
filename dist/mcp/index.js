"use strict";
/**
 * Model Context Protocol (MCP) Server Implementation.
 * Exposes Warborn OS Tools, Prompts, and Resources over MCP.
 * @module @warborn/gateway/mcp
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarbornMCPServer = void 0;
class WarbornMCPServer {
    sdk;
    constructor(sdk) {
        this.sdk = sdk;
    }
    getCapabilities() {
        return {
            tools: { listChanged: true },
            prompts: { listChanged: true },
            resources: { subscribe: true },
        };
    }
    listTools() {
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
    async callTool(name, args) {
        if (name === 'warborn_brain_plan') {
            return this.sdk.brain.plan(args.goal);
        }
        if (name === 'warborn_memory_search') {
            return this.sdk.memory.search(args.query);
        }
        throw new Error(`MCP Tool "${name}" not found.`);
    }
}
exports.WarbornMCPServer = WarbornMCPServer;
//# sourceMappingURL=index.js.map