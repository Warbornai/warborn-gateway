/**
 * HTTP Server Core & Routing Gateway for Warborn OS.
 * @module @warborn/gateway/server
 */
import { GatewayRESTController } from '../rest';
import { GatewayStreamingController } from '../streaming';
import { WarbornMCPServer } from '../mcp';
import { WarbornSDK } from '@warborn/sdk';
import { PlatformConfig } from '@warborn/config';
export declare class WarbornGateway {
    readonly sdk: WarbornSDK;
    readonly config: PlatformConfig;
    readonly rest: GatewayRESTController;
    readonly streaming: GatewayStreamingController;
    readonly mcp: WarbornMCPServer;
    constructor(config?: PlatformConfig);
    /** Start the Gateway HTTP, WebSocket, & MCP Server */
    start(): Promise<void>;
}
export declare function createWarbornGateway(): WarbornGateway;
//# sourceMappingURL=index.d.ts.map