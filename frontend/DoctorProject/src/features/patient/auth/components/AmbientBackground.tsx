/** هالات لونية ناعمة في الخلفية (زينة بس) */
export default function AmbientBackground() {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none overflow-hidden flex items-center justify-center"
      >
        <div className="w-[600px] h-[600px] rounded-full bg-linear-to-tr from-secondary-fixed-dim/20 via-primary-fixed/15 to-transparent blur-3xl opacity-70 translate-x-12 -translate-y-8" />
        <div className="absolute w-[450px] h-[450px] rounded-full bg-linear-to-bl from-tertiary-fixed/15 to-transparent blur-2xl opacity-60 -translate-x-16 translate-y-16" />
      </div>
    );
  }