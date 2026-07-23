/**
 * Server-Sent Events (SSE) & Real-Time Streaming Handlers.
 * @module @warborn/gateway/streaming
 */

import { WarbornSDK } from '@warborn/sdk';

export class GatewayStreamingController {
  constructor(private readonly sdk: WarbornSDK) {}

  public async *streamChatResponse(messages: readonly any[]): AsyncIterable<string> {
    for await (const chunk of this.sdk.chat.stream(messages)) {
      yield `data: ${JSON.stringify({ text: chunk })}\n\n`;
    }
    yield 'event: close\ndata: [DONE]\n\n';
  }
}
