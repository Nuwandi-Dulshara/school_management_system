import type { ReactNode } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

export interface ProtectedRouteProps {
  /**
   * Phase 01 has no fake authentication sessions, so protected routes
   * default to unauthenticated (false) until Phase 02 JWT auth is integrated.
   */
  isAuthenticated?: boolean;
  redirectTo?: string;
  children?: ReactNode;
}

export function ProtectedRoute({
  isAuthenticated = false,
  redirectTo = '/403',
  children,
}: ProtectedRouteProps) {
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }
  return children ? <>{children}</> : <Outlet />;
}

