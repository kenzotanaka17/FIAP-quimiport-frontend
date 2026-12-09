import type { UserRole } from '@/types';

export interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}
