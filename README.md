# ⚡ @warborn/gateway

> **Official API Gateway, Streaming, & MCP Server for the Warborn AI Operating System.**

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

---

## 🌐 Overview

`@warborn/gateway` is the network boundary of Warborn OS. It exposes REST APIs (`/api/v1`), Server-Sent Events (SSE), WebSockets, and Model Context Protocol (MCP) server endpoints wrapping `@warborn/sdk`.

---

## 💡 Quick Start

```typescript
import { createWarbornGateway } from '@warborn/gateway';

const gateway = createWarbornGateway();
await gateway.start();

// Access REST Controller
const health = await gateway.rest.getHealth();
console.log("Gateway Health:", health);

// Access MCP Capabilities
console.log("MCP Capabilities:", gateway.mcp.getCapabilities());
```

---

## 📄 License

MIT © 2026 Warborn Technologies
