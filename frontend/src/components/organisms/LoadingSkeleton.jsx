function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(4)].map((_, index) => (
        <div key={index} className="h-20 rounded-3xl bg-slate-200/70" />
      ))}
    </div>
  );
}

export default LoadingSkeleton;
