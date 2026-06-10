import { useEffect, useState } from 'react';
import StatisticCard from '../../components/molecules/StatisticCard';
import SummaryCard from '../../components/molecules/SummaryCard';
import BillCard from '../../components/molecules/BillCard';
import { getDashboardOverview } from '../../services/groupService';
import Loader from '../../components/atoms/Loader';
import useToast from '../../hooks/useToast';

function DashboardPage() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    getDashboardOverview()
      .then((data) => setOverview(data))
      .catch(() => {
        showToast('Gagal memuat dashboard. Periksa koneksi backend.', 'danger');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (!overview) {
    return (
      <section className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
          <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
          <p className="mt-2 text-slate-600">Tidak dapat memuat data dashboard.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <header className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <p className="mt-2 text-slate-600">Ikhtisar grup, tagihan, dan pembayaran terbaru.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatisticCard title="Total Grup" value={overview.totalGroups} />
        <StatisticCard title="Total Tagihan" value={overview.totalBills} />
        <StatisticCard title="Total Pengeluaran" value={`Rp${overview.totalExpense.toLocaleString('id-ID')}`} />
        <StatisticCard title="Pembayaran Tertunda" value={overview.pendingPayments} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SummaryCard title="Aktivitas Terbaru" value={overview.recentActivities.join(', ')} detail="Lihat aktivitas terbaru dalam grup Anda." />
        <div className="space-y-4">
          {overview.recentBills.map((bill) => (
            <BillCard key={bill.id} bill={bill} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default DashboardPage;
