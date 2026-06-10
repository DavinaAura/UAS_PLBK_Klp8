function ProgressBar({ label, value, percent }) {
  return (
    <div className="space-y-2 text-sm text-slate-700">
      <div className="flex items-center justify-between">
        <span>{label}</span>
        <span className="font-semibold">{percent}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;
