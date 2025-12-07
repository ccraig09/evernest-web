import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

/**
 * Marks an endpoint as public, bypassing JWT authentication.
 * Use this for routes like login, signup, health checks, etc.
 */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

