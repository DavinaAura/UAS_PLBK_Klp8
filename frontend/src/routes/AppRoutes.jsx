import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout';
import AuthLayout from '../layouts/AuthLayout';
import ProtectedRoute from './ProtectedRoute';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import DashboardPage from '../pages/dashboard/DashboardPage';
import GroupsPage from '../pages/groups/GroupsPage';
import GroupDetailPage from '../pages/groups/GroupDetailPage';
import CreateGroupPage from '../pages/groups/CreateGroupPage';
import BillsPage from '../pages/bills/BillsPage';
import CreateBillPage from '../pages/bills/CreateBillPage';
import BillSummaryPage from '../pages/bills/BillSummaryPage';
import PaymentsPage from '../pages/payments/PaymentsPage';
import ProfilePage from '../pages/profile/ProfilePage';
import NotFoundPage from '../pages/NotFoundPage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route element={<AuthLayout />}>
        <Route path="/masuk" element={<LoginPage />} />
        <Route path="/daftar" element={<RegisterPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/grup" element={<GroupsPage />} />
        <Route path="/grup/buat" element={<CreateGroupPage />} />
        <Route path="/grup/:groupId" element={<GroupDetailPage />} />
        <Route path="/tagihan" element={<BillsPage />} />
        <Route path="/grup/:groupId/buat-tagihan" element={<CreateBillPage />} />
        <Route path="/grup/:groupId/tagihan/:billId" element={<BillSummaryPage />} />
        <Route path="/pembayaran" element={<PaymentsPage />} />
        <Route path="/profil" element={<ProfilePage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
