"use strict";
/**
 * Server-Sent Events (SSE) & Real-Time Streaming Handlers.
 * @module @warborn/gateway/streaming
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.GatewayStreamingController = void 0;
class GatewayStreamingController {
    sdk;
    constructor(sdk) {
        this.sdk = sdk;
    }
    async *streamChatResponse(messages) {
        for await (const chunk of this.sdk.chat.stream(messages)) {
            yield `data: ${JSON.stringify({ text: chunk })}\n\n`;
        }
        yield 'event: close\ndata: [DONE]\n\n';
    }
}
exports.GatewayStreamingController = GatewayStreamingController;
//# sourceMappingURL=index.js.map