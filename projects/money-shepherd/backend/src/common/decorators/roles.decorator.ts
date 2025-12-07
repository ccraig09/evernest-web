import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

/**
 * Decorator to specify which roles can access a route.
 * Works with the RolesGuard to enforce role-based access control.
 */
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);

