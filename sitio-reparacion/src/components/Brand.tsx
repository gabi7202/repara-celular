/** Logotipo RT + wordmark de ReparaCel Tapachula. */
export function Brand() {
  return (
    <a
      href="/"
      aria-label="ReparaCel Tapachula — Ir al inicio"
      className="group inline-flex items-center gap-2.5 rounded-2xl sm:gap-3"
    >
      <img
        src="/logo-reparacel.png"
        alt=""
        width={44}
        height={44}
        className="h-10 w-10 object-contain drop-shadow-[0_8px_14px_rgba(11,99,246,0.22)] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11"
        draggable={false}
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[19px] font-extrabold tracking-[-0.02em] text-ink sm:text-[21px]">
          Repara<span className="text-brand">Cel</span>
        </span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.22em] text-slate-500 sm:text-[10px]">
          Tapachula · iPhone
        </span>
      </span>
    </a>
  );
}
