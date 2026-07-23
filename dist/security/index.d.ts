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
export declare function verifyApiKey(apiKey: string): AuthContext | null;
//# sourceMappingURL=index.d.ts.map