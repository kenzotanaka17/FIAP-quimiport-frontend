import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/layouts/AppLayout';
import { AdminCargasPage } from '@/pages/AdminCargasPage';
import { CargaCreatePage } from '@/pages/CargaCreatePage';
import { CargaDetailPage } from '@/pages/CargaDetailPage';
import { CargaStatusPage } from '@/pages/CargaStatusPage';
import { CargasListPage } from '@/pages/CargasListPage';
import { LoginPage } from '@/pages/LoginPage';
import { ProdutosPage } from '@/pages/ProdutosPage';
import { UnauthorizedPage } from '@/pages/UnauthorizedPage';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import type { UserRole } from '@/types';

const WRITE_ROLES: UserRole[] = ['ADMINISTRADOR', 'OPERADOR'];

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
