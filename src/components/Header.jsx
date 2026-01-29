import { PALETTE } from "../styles/theme";

export default function Header() {
  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur"
      style={{ borderColor: PALETTE.line, backgroundColor: "rgba(253,252,249,0.85)" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div
            className="grid h-9 w-9 place-items-center rounded-2xl text-white shadow-sm"
            style={{ backgroundColor: PALETTE.deep }}
            aria-label="GS"
            title="Gunnar Schuster"
          >
            <span className="text-sm font-medium">GS</span>
          </div>
          <div>
            <div className="font-medium tracking-tight leading-none">Gunnar Schuster</div>
            <div
              className="mt-1 text-[11px] font-medium uppercase tracking-[0.35em]"
              style={{ color: "rgba(107,100,86,0.85)" }}
            >
              Research notes
            </div>
          </div>
        </div>

        <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.28em] md:flex" style={{ color: PALETTE.inkMuted }}>
          <a href="#start" className="hover:opacity-80">Method</a>
          <a href="#content" className="hover:opacity-80">Archive</a>
          <a href="#about" className="hover:opacity-80">Author</a>
          <a href="#contact" className="hover:opacity-80">Subscribe</a>
        </nav>

        <button
          className="rounded-full px-4 py-2 text-sm font-medium text-white shadow-sm"
          style={{ backgroundColor: PALETTE.deep }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = PALETTE.deepHover)}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = PALETTE.deep)}
        >
          Free guide
        </button>
      </div>
    </header>
  );
}
