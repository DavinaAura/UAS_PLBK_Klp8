function ToastNotification({ message, type = 'success' }) {
  if (!message) return null;

  const variants = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    danger: 'bg-red-50 border-red-200 text-red-800',
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 w-full max-w-sm rounded-3xl border p-4 shadow-xl ${variants[type]}`}>
      {message}
    </div>
  );
}

export default ToastNotification;
