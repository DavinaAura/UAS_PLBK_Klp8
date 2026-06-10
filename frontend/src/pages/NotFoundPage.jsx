import { Link } from 'react-router-dom';
import Button from '../components/atoms/Button';

function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center rounded-3xl bg-white p-10 text-center shadow-sm shadow-slate-200">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">404</p>
      <h1 className="mt-4 text-3xl font-semibold text-slate-900">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-slate-500">Halaman yang Anda cari tidak tersedia atau sudah dipindahkan.</p>
      <Link to="/dashboard" className="mt-6 inline-flex">
        <Button variant="primary">Kembali ke Dashboard</Button>
      </Link>
    </div>
  );
}

export default NotFoundPage;
