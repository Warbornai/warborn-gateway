/**
 * Model Context Protocol (MCP) Server Implementation.
 * Exposes Warborn OS Tools, Prompts, and Resources over MCP.
 * @module @warborn/gateway/mcp
 */
import { WarbornSDK } from '@warborn/sdk';
export declare class WarbornMCPServer {
    private readonly sdk;
    constructor(sdk: WarbornSDK);
    getCapabilities(): {
        tools: {
            listChanged: boolean;
        };
        prompts: {
            listChanged: boolean;
        };
        resources: {
            subscribe: boolean;
        };
    };
    listTools(): ({
        name: string;
        description: string;
        inputSchema: {
            type: string;
            properties: {
                goal: {
                    type: string;
                };
                query?: undefined;
            };
            required: string[];
        };
    } | {
        name: string;
        description: string;
        inputSchema: {
            type: string;
            properties: {
                query: {
                    type: string;
                };
                goal?: undefined;
            };
            required: string[];
        };
    })[];
    callTool(name: string, args: any): Promise<import("@warborn/runtime").BrainPlan | readonly import("@warborn/types").MemoryRecord[]>;
}
//# sourceMappingURL=index.d.ts.map