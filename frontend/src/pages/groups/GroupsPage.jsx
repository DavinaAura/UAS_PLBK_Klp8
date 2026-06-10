import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import GroupCard from '../../components/molecules/GroupCard';
import SearchBar from '../../components/molecules/SearchBar';
import { getGroups } from '../../services/groupService';
import Loader from '../../components/atoms/Loader';
import useToast from '../../hooks/useToast';

function GroupsPage() {
  const [groups, setGroups] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    getGroups()
      .then((data) => setGroups(data))
      .catch(() => {
        showToast('Gagal memuat grup. Periksa koneksi backend.', 'danger');
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredGroups = groups.filter((group) => group.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Grup Saya</h1>
            <p className="mt-2 text-slate-600">Lihat semua grup dan atur anggota dengan mudah.</p>
          </div>
          <Link to="/grup/buat" className="inline-flex items-center justify-center rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900">
            Buat Grup Baru
          </Link>
        </div>
      </div>

      <div className="space-y-4">
        <SearchBar value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari grup..." />
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {filteredGroups.map((group) => (
            <GroupCard key={group.id} group={group} />
          ))}
        </div>
      )}
    </section>
  );
}

export default GroupsPage;
