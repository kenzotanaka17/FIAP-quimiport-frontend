import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/layouts/app-layout';
import { AdminCargasPage } from '@/pages/admin-cargas-page';
import { CargaCreatePage } from '@/pages/carga-create-page';
import { CargaDetailPage } from '@/pages/carga-detail-page';
import { CargaStatusPage } from '@/pages/carga-status-page';
import { CargasListPage } from '@/pages/cargas-list-page';
import { LoginPage } from '@/pages/login-page';
import { ProdutosPage } from '@/pages/produtos-page';
import { UnauthorizedPage } from '@/pages/unauthorized-page';
import { ProtectedRoute } from '@/routes/protected-route';
import { WRITE_ROLES } from './constants';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to="/cargas" replace />} />
            <Route path="/cargas" element={<CargasListPage />} />
            <Route path="/cargas/:id" element={<CargaDetailPage />} />
            <Route path="/produtos" element={<ProdutosPage />} />
            <Route path="/nao-autorizado" element={<UnauthorizedPage />} />

            <Route element={<ProtectedRoute allowedRoles={WRITE_ROLES} />}>
              <Route path="/cargas/nova" element={<CargaCreatePage />} />
              <Route path="/cargas/:id/status" element={<CargaStatusPage />} />
              <Route path="/admin/cargas" element={<AdminCargasPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/cargas" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
