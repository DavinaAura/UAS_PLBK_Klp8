import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import SummaryCard from '../../components/molecules/SummaryCard';
import ProgressBar from '../../components/molecules/ProgressBar';
import { getBillSummary } from '../../services/billService';
import Loader from '../../components/atoms/Loader';
import useToast from '../../hooks/useToast';

function BillSummaryPage() {
  const { billId } = useParams();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    getBillSummary(billId)
      .then(setSummary)
      .catch(() => {
        showToast('Gagal memuat ringkasan tagihan. Periksa koneksi backend.', 'danger');
      })
      .finally(() => setLoading(false));
  }, [billId]);

  if (loading) {
    return <Loader />;
  }

  if (!summary) {
    return (
      <section className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
          <h1 className="text-2xl font-semibold text-slate-900">Ringkasan Tagihan</h1>
          <p className="mt-2 text-slate-600">Tidak dapat memuat data ringkasan tagihan.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Ringkasan Tagihan #{billId}</h1>
        <p className="mt-2 text-slate-600">Lihat pembagian biaya per anggota dan status pembayaran.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <SummaryCard title="Total Tagihan" value={`Rp${summary.total.toLocaleString('id-ID')}`} />
        <SummaryCard title="Pembayaran Tertunda" value={summary.pending} />
        <SummaryCard title="Jumlah Anggota" value={summary.breakdown.length} />
      </div>

      <div className="space-y-6 rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
        <h2 className="text-lg font-semibold text-slate-900">Fairness Insight</h2>
        <div className="space-y-4">
          {summary.breakdown.map((member) => (
            <ProgressBar key={member.name} label={`${member.name} • Rp${member.amount.toLocaleString('id-ID')}`} percent={member.percentage} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BillSummaryPage;
