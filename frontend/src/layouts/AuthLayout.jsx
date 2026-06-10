import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Loader from '../components/atoms/Loader';

function AuthLayout() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <Loader />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-lightBlue px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/60">
        <header className="mb-8 text-center">
          <h1 className="text-2xl font-semibold text-primary">SplitBill Smart</h1>
          <p className="mt-2 text-slate-600">Aplikasi pembagian biaya kelompok yang adil dan transparan.</p>
        </header>
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
