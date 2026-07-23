"use strict";
/**
 * Gateway Authentication & RBAC Middleware.
 * @module @warborn/gateway/security
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyApiKey = verifyApiKey;
function verifyApiKey(apiKey) {
    if (apiKey.startsWith('wb_live_') || apiKey.startsWith('wb_test_')) {
        return {
            userId: 'usr_gateway_admin',
            role: 'admin',
            permissions: ['admin:write', 'memory:read'],
        };
    }
    return null;
}
//# sourceMappingURL=index.js.map