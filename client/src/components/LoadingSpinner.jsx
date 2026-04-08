function LoadingSpinner() {
  return (
    <div className="flex justify-center py-8">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-emerald-500" role="status">
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}

export default LoadingSpinner;
