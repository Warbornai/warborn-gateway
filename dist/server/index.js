"use strict";
/**
 * HTTP Server Core & Routing Gateway for Warborn OS.
 * @module @warborn/gateway/server
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarbornGateway = void 0;
exports.createWarbornGateway = createWarbornGateway;
const rest_1 = require("../rest");
const streaming_1 = require("../streaming");
const mcp_1 = require("../mcp");
const sdk_1 = require("@warborn/sdk");
const config_1 = require("@warborn/config");
class WarbornGateway {
    sdk;
    config;
    rest;
    streaming;
    mcp;
    constructor(config) {
        this.config = config || (0, config_1.getPlatformConfig)();
        this.sdk = (0, sdk_1.createWarbornSDK)();
        this.rest = new rest_1.GatewayRESTController(this.sdk);
        this.streaming = new streaming_1.GatewayStreamingController(this.sdk);
        this.mcp = new mcp_1.WarbornMCPServer(this.sdk);
    }
    /** Start the Gateway HTTP, WebSocket, & MCP Server */
    async start() {
        await this.sdk.initialize();
        console.log(`⚡ Warborn Gateway started on port ${this.config.api.port} (${this.config.environment.mode} mode).`);
    }
}
exports.WarbornGateway = WarbornGateway;
function createWarbornGateway() {
    return new WarbornGateway();
}
//# sourceMappingURL=index.js.map