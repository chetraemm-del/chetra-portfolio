export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center bg-white/35 backdrop-blur-[2px] pointer-events-none"
    >
      <div className="flex items-center justify-center">
        <div className="h-12 w-32 animate-spin rounded-full border-t-2 border-b-2 border-blue-900" />
      </div>
    </div>
  );
}
