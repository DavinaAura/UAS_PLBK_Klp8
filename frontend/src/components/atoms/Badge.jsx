function Badge({ children, variant = 'primary' }) {
  const styles = {
    primary: 'rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary',
    success: 'rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700',
    warning: 'rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700',
    danger: 'rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700',
  };

  return <span className={styles[variant] || styles.primary}>{children}</span>;
}

export default Badge;
