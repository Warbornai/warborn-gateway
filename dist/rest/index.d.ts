/**
 * REST API Routes (/api/v1).
 * Delegated 100% to @warborn/sdk.
 * @module @warborn/gateway/rest
 */
import { WarbornSDK } from '@warborn/sdk';
export declare class GatewayRESTController {
    private readonly sdk;
    constructor(sdk?: WarbornSDK);
    getHealth(): Promise<{
        status: string;
        version: string;
        timestamp: string;
        sdkStatus: string;
    }>;
    postChatComplete(messages: readonly any[]): Promise<import("@warborn/types").ChatResponse>;
    getAgents(): Promise<readonly import("@warborn/types").AgentInstance[]>;
    getProviders(): Promise<string[]>;
    postMemoryStore(content: string, type?: any): Promise<import("@warborn/types").MemoryRecord>;
}
//# sourceMappingURL=index.d.ts.map