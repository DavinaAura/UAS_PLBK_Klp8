function StatisticCard({ title, value, description }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200">
      <p className="text-sm text-slate-500">{title}</p>
      <h3 className="mt-4 text-3xl font-semibold text-slate-900">{value}</h3>
      {description && <p className="mt-2 text-sm text-slate-500">{description}</p>}
    </div>
  );
}

export default StatisticCard;
