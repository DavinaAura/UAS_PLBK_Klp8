function Button({ children, type = 'button', variant = 'primary', ...props }) {
  const baseStyles = 'inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition-colors';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-slate-100 text-slate-800 hover:bg-slate-200',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  };

  return (
    <button type={type} className={`${baseStyles} ${variants[variant] ?? variants.primary}`} {...props}>
      {children}
    </button>
  );
}

export default Button;
