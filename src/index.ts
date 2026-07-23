/**
 * @warborn/gateway - Official API Gateway & MCP Server for Warborn OS
 * Single Network Boundary exposing REST, SSE, WebSockets, and MCP over @warborn/sdk.
 * @packageDocumentation
 */

export * from './server';
export * from './rest';
export * from './streaming';
export * from './mcp';
export * from './security';

export const WARBORN_GATEWAY_VERSION = '0.1.0';
