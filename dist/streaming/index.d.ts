/**
 * Server-Sent Events (SSE) & Real-Time Streaming Handlers.
 * @module @warborn/gateway/streaming
 */
import { WarbornSDK } from '@warborn/sdk';
export declare class GatewayStreamingController {
    private readonly sdk;
    constructor(sdk: WarbornSDK);
    streamChatResponse(messages: readonly any[]): AsyncIterable<string>;
}
//# sourceMappingURL=index.d.ts.map