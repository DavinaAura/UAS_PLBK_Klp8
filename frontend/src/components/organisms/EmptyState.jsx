function EmptyState({ title, description, actionText, onAction }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
      <p className="text-sm uppercase tracking-[0.24em] text-primary">{title}</p>
      <p className="mt-4 text-lg font-semibold text-slate-900">{description}</p>
      {actionText && (
        <button onClick={onAction} className="mt-6 rounded-2xl bg-primary px-5 py-2 text-sm font-semibold text-white">
          {actionText}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
