export function PageBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute left-1/2 top-0 h-[40rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(142,180,255,0.12),transparent_65%)]" />
      <div className="absolute -left-24 bottom-1/4 h-80 w-80 rounded-full bg-violet/8 blur-3xl" />
      <div className="absolute -right-16 top-1/3 h-72 w-72 rounded-full bg-accent-2/8 blur-3xl" />
    </div>
  );
}
