import { useEffect, useState } from 'react';
import { getPayments, updatePaymentStatus } from '../../services/paymentService';
import Loader from '../../components/atoms/Loader';
import Badge from '../../components/atoms/Badge';
import Button from '../../components/atoms/Button';
import useToast from '../../hooks/useToast';

function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    getPayments()
      .then((data) => setPayments(data))
      .catch(() => {
        showToast('Gagal memuat pembayaran. Periksa koneksi backend.', 'danger');
      })
      .finally(() => setLoading(false));
  }, []);

  const handleMarkPaid = async (paymentId) => {
    setSaving(true);
    try {
      const updated = await updatePaymentStatus(paymentId, 'Lunas');
      setPayments((current) => current.map((payment) => (payment.id === paymentId ? { ...payment, status: updated.status } : payment)));
      showToast('Status pembayaran berhasil diperbarui.', 'success');
    } catch (error) {
      showToast('Gagal memperbarui status pembayaran.', 'danger');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Pembayaran</h1>
        <p className="mt-2 text-slate-600">Kelola status pembayaran untuk setiap tagihan.</p>
      </div>

      <div className="space-y-4">
        {payments.map((payment) => (
          <div key={payment.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{payment.title}</h2>
                <p className="text-sm text-slate-600">Rp{payment.amount.toLocaleString('id-ID')}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant={payment.status === 'Lunas' ? 'success' : payment.status === 'Tertunda' ? 'warning' : 'danger'}>{payment.status}</Badge>
                {payment.status !== 'Lunas' && (
                  <Button type="button" disabled={saving} onClick={() => handleMarkPaid(payment.id)} variant="secondary">
                    Tandai Lunas
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PaymentsPage;
