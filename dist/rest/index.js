"use strict";
/**
 * REST API Routes (/api/v1).
 * Delegated 100% to @warborn/sdk.
 * @module @warborn/gateway/rest
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.GatewayRESTController = void 0;
const sdk_1 = require("@warborn/sdk");
class GatewayRESTController {
    sdk;
    constructor(sdk) {
        this.sdk = sdk || (0, sdk_1.createWarbornSDK)();
    }
    async getHealth() {
        return {
            status: 'healthy',
            version: '0.1.0',
            timestamp: new Date().toISOString(),
            sdkStatus: 'connected',
        };
    }
    async postChatComplete(messages) {
        return this.sdk.chat.complete(messages);
    }
    async getAgents() {
        return this.sdk.agents.list();
    }
    async getProviders() {
        return this.sdk.providers.list();
    }
    async postMemoryStore(content, type) {
        return this.sdk.memory.store(content, type);
    }
}
exports.GatewayRESTController = GatewayRESTController;
//# sourceMappingURL=index.js.map