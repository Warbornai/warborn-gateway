/**
 * Gateway Authentication & RBAC Middleware.
 * @module @warborn/gateway/security
 */

import { UserRole, Permission } from '@warborn/types';

export interface AuthContext {
  readonly userId: string;
  readonly role: UserRole;
  readonly permissions: readonly Permission[];
}

export function verifyApiKey(apiKey: string): AuthContext | null {
  if (apiKey.startsWith('wb_live_') || apiKey.startsWith('wb_test_')) {
    return {
      userId: 'usr_gateway_admin',
      role: 'admin' as any,
      permissions: ['admin:write' as any, 'memory:read' as any],
    };
  }
  return null;
}
