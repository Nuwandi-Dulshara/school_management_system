import { Route, Routes } from 'react-router-dom';
import { appEnv } from '@/config/env';
import { AuthLayout } from '@/layouts/AuthLayout';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { PublicLayout } from '@/layouts/PublicLayout';
import { LoginPage } from '@/pages/auth/LoginPage';
import { ForbiddenPage } from '@/pages/errors/ForbiddenPage';
import { NotFoundPage } from '@/pages/errors/NotFoundPage';
import { ServerErrorPage } from '@/pages/errors/ServerErrorPage';
import { DashboardPreviewPage } from '@/pages/public/DashboardPreviewPage';
import { HomePage } from '@/pages/public/HomePage';
import { PublicSectionPlaceholderPage } from '@/pages/public/PublicSectionPlaceholderPage';
import { ProtectedRoute } from '@/routes/ProtectedRoute';

export function AppRouter() {
  return (
    <Routes>
      {/* Global Public Website Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<PublicSectionPlaceholderPage titleKey="nav.about" />} />
        <Route
          path="/academics"
          element={<PublicSectionPlaceholderPage titleKey="nav.academics" />}
        />
        <Route
          path="/admissions"
          element={<PublicSectionPlaceholderPage titleKey="nav.admissions" />}
        />
        <Route path="/news" element={<PublicSectionPlaceholderPage titleKey="nav.news" />} />
        <Route path="/events" element={<PublicSectionPlaceholderPage titleKey="nav.events" />} />
        <Route path="/gallery" element={<PublicSectionPlaceholderPage titleKey="nav.gallery" />} />
        <Route path="/contact" element={<PublicSectionPlaceholderPage titleKey="nav.contact" />} />

        {/* Standard Error Pages */}
        <Route path="/403" element={<ForbiddenPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="/500" element={<ServerErrorPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Authentication Layout Foundation */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* Protected Dashboard Routes (Denied by default until Phase 02 Auth) */}
      <Route element={<ProtectedRoute isAuthenticated={false} redirectTo="/403" />}>
        <Route path="/dashboard/*" element={<DashboardLayout />} />
      </Route>

      {/* Development-Only Dashboard Shell Preview (Contains zero sensitive data) */}
      {appEnv.isDev && (
        <Route
          path="/dev/dashboard-preview"
          element={
            <DashboardLayout isDevPreview>
              <DashboardPreviewPage />
            </DashboardLayout>
          }
        />
      )}
    </Routes>
  );
}

