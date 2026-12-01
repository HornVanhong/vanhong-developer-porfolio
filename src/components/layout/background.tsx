/** Fixed ambient backdrop: faint grid, soft colour blooms and grain. */
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_70%)]" />
      <div className="absolute -top-56 left-1/2 h-[32rem] w-[64rem] -translate-x-1/2 rounded-full bg-neon/15 blur-[140px] dark:bg-neon/12" />
      <div className="absolute top-[40%] -right-60 size-[34rem] rounded-full bg-neon-2/10 blur-[130px]" />
      <div className="absolute -bottom-60 -left-48 size-[32rem] rounded-full bg-neon/10 blur-[130px] dark:bg-neon/[0.07]" />
      <svg className="absolute inset-0 size-full opacity-[0.03] mix-blend-overlay dark:opacity-[0.05]">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
}
