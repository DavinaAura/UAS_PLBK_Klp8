import Badge from '../atoms/Badge';
import { formatCurrency } from '../../utils/formatter';

function BillCard({ bill }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200 transition hover:shadow-md">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{bill.title}</h3>
          <p className="mt-2 text-sm text-slate-600">{bill.members} anggota</p>
        </div>
        <Badge variant={bill.status === 'tertunda' ? 'warning' : 'success'}>{bill.status === 'tertunda' ? 'Tertunda' : 'Lunas'}</Badge>
      </div>
      <p className="mt-4 text-2xl font-semibold text-slate-900">{formatCurrency(bill.amount)}</p>
    </article>
  );
}

export default BillCard;
