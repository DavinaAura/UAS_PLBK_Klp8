import { Link } from 'react-router-dom';
import Badge from '../atoms/Badge';

function GroupCard({ group }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200 transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{group.name}</h3>
          <p className="mt-2 text-sm text-slate-600">{group.description}</p>
        </div>
        <Badge variant="primary">{group.members.length} anggota</Badge>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <span>{group.active_bills} tagihan aktif</span>
        <Link to={`/grup/${group.id}`} className="font-semibold text-primary hover:text-slate-900">
          Lihat detail
        </Link>
      </div>
    </article>
  );
}

export default GroupCard;
