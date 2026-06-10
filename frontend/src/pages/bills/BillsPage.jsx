import { useEffect, useState } from 'react';
import BillCard from '../../components/molecules/BillCard';
import { getBills } from '../../services/billService';
import Loader from '../../components/atoms/Loader';
import EmptyState from '../../components/organisms/EmptyState';
import useToast from '../../hooks/useToast';

function BillsPage() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    getBills()
      .then((data) => setBills(data))
      .catch(() => {
        showToast('Gagal memuat tagihan. Periksa koneksi backend.', 'danger');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Tagihan</h1>
        <p className="mt-2 text-slate-600">Kelola semua tagihan grup di satu tempat.</p>
      </div>

      {bills.length === 0 ? (
        <EmptyState title="Tagihan kosong" description="Belum ada tagihan yang dibuat. Buat tagihan baru untuk memulai." actionText="Buat Tagihan" />
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {bills.map((bill) => (
            <BillCard key={bill.id} bill={bill} />
          ))}
        </div>
      )}
    </section>
  );
}

export default BillsPage;
