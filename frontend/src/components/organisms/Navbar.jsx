import { FaBell, FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/masuk');
  };

  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-sm shadow-slate-200 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Halo, Selamat datang!</h2>
        <p className="mt-1 text-sm text-slate-500">Lihat ringkasan terbaru dan kelola grup Anda dengan mudah.</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-200">
          <FaBell /> Notifikasi
        </button>
        <button onClick={handleLogout} className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900">
          <FaSignOutAlt /> Keluar
        </button>
      </div>
    </div>
  );
}

export default Navbar;
