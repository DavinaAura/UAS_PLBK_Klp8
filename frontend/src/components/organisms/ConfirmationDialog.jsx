function ConfirmationDialog({ title, description, confirmText = 'Ya', cancelText = 'Batal', onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
        <p className="mt-3 text-slate-600">{description}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button className="rounded-2xl border border-slate-200 px-4 py-2 text-sm text-slate-700" onClick={onCancel}>
            {cancelText}
          </button>
          <button className="rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-white" onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationDialog;
