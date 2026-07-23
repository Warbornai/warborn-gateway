/**
 * REST API Routes (/api/v1).
 * Delegated 100% to @warborn/sdk.
 * @module @warborn/gateway/rest
 */

import { WarbornSDK, createWarbornSDK } from '@warborn/sdk';

export class GatewayRESTController {
  private readonly sdk: WarbornSDK;

  constructor(sdk?: WarbornSDK) {
    this.sdk = sdk || createWarbornSDK();
  }

  public async getHealth() {
    return {
      status: 'healthy',
      version: '0.1.0',
      timestamp: new Date().toISOString(),
      sdkStatus: 'connected',
    };
  }

  public async postChatComplete(messages: readonly any[]) {
    return this.sdk.chat.complete(messages);
  }

  public async getAgents() {
    return this.sdk.agents.list();
  }

  public async getProviders() {
    return this.sdk.providers.list();
  }

  public async postMemoryStore(content: string, type?: any) {
    return this.sdk.memory.store(content, type);
  }
}
