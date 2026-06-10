import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import MemberCard from '../../components/molecules/MemberCard';
import BillCard from '../../components/molecules/BillCard';
import { getGroupById } from '../../services/groupService';
import { getBills } from '../../services/billService';
import Loader from '../../components/atoms/Loader';
import useToast from '../../hooks/useToast';

function GroupDetailPage() {
  const { groupId } = useParams();
  const [group, setGroup] = useState(null);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    Promise.all([getGroupById(groupId), getBills(groupId)])
      .then(([groupData, billData]) => {
        setGroup(groupData);
        setBills(billData);
      })
      .catch(() => {
        showToast('Gagal memuat detail grup. Periksa koneksi backend.', 'danger');
      })
      .finally(() => setLoading(false));
  }, [groupId]);

  if (loading) {
    return <Loader />;
  }

  if (!group) {
    return (
      <section className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
          <h1 className="text-2xl font-semibold text-slate-900">Detail Grup</h1>
          <p className="mt-2 text-slate-600">Tidak dapat memuat detail grup.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Detail Grup</h1>
            <p className="mt-2 text-slate-600">{group.description}</p>
          </div>
          <Link to={`/grup/${groupId}/buat-tagihan`} className="inline-flex items-center justify-center rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900">
            Buat Tagihan
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Anggota Grup</h2>
          <div className="mt-4 grid gap-3">
            {group.members.map((name) => (
              <MemberCard key={name} name={name} />
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Tagihan Terbaru</h2>
          <div className="mt-4 space-y-4">
            {bills.length > 0 ? bills.map((bill) => (
              <BillCard key={bill.id} bill={bill} />
            )) : <p className="text-sm text-slate-500">Belum ada tagihan untuk grup ini.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GroupDetailPage;
