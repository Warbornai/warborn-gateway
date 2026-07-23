/**
 * HTTP Server Core & Routing Gateway for Warborn OS.
 * @module @warborn/gateway/server
 */

import { GatewayRESTController } from '../rest';
import { GatewayStreamingController } from '../streaming';
import { WarbornMCPServer } from '../mcp';
import { WarbornSDK, createWarbornSDK } from '@warborn/sdk';
import { PlatformConfig, getPlatformConfig } from '@warborn/config';

export class WarbornGateway {
  public readonly sdk: WarbornSDK;
  public readonly config: PlatformConfig;
  public readonly rest: GatewayRESTController;
  public readonly streaming: GatewayStreamingController;
  public readonly mcp: WarbornMCPServer;

  constructor(config?: PlatformConfig) {
    this.config = config || getPlatformConfig();
    this.sdk = createWarbornSDK();
    this.rest = new GatewayRESTController(this.sdk);
    this.streaming = new GatewayStreamingController(this.sdk);
    this.mcp = new WarbornMCPServer(this.sdk);
  }

  /** Start the Gateway HTTP, WebSocket, & MCP Server */
  public async start(): Promise<void> {
    await this.sdk.initialize();
    console.log(`⚡ Warborn Gateway started on port ${this.config.api.port} (${this.config.environment.mode} mode).`);
  }
}

export function createWarbornGateway(): WarbornGateway {
  return new WarbornGateway();
}
