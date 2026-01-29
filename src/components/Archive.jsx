import { PALETTE } from "../styles/theme.js";
import { videos } from "../data/videos.js";
import Card from "./Card.jsx";

export default function Archive() {
  return (
    <section id="content" className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <div
            className="text-[11px] font-medium uppercase tracking-[0.35em]"
            style={{ color: "rgba(107,100,86,0.85)" }}
          >
            Research archive
          </div>

          <h2 className="mt-3 text-[1.85rem] font-normal italic tracking-[-0.01em]">
            Videos & notes
          </h2>

          <p className="mt-3 leading-[1.7] max-w-2xl" style={{ color: PALETTE.inkSoft }}>
            Curated explanations that hold up over time. Browse by topic and watch the core ideas first.
          </p>
        </div>

        <div className="flex gap-2">
          {["Bitcoin", "Markets", "Security", "Mindset"].map((t) => (
            <button
              key={t}
              className="rounded-full border px-4 py-2 text-xs font-medium shadow-sm hover:opacity-90"
              style={{
                borderColor: PALETTE.line,
                backgroundColor: "rgba(253,252,249,0.85)",
                color: PALETTE.ink,
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {videos.map((v) => (
          <a key={v.id} href="#" className="group block focus:outline-none" aria-label={`Open: ${v.title}`}>
            <Card>
              <div className="p-4 transition-shadow duration-300 group-hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)]">
                <div
                  className="relative overflow-hidden rounded-2xl border shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5"
                  style={{
                    borderColor: PALETTE.line,
                    backgroundImage: "linear-gradient(135deg, #1c1a16, #3b3324)",
                  }}
                >
                  {/* your gold/depth blobs */}
                  <div
                    className="absolute inset-0 opacity-70"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 20% 20%, rgba(201,162,77,0.40), transparent 55%), radial-gradient(circle at 80% 30%, rgba(253,252,249,0.14), transparent 55%), radial-gradient(circle at 50% 90%, rgba(201,162,77,0.18), transparent 55%)",
                    }}
                  />

                  {/* subtle highlight + vignette so it feels embedded */}
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg, rgba(253,252,249,0.10), rgba(253,252,249,0.00) 35%, rgba(28,26,22,0.12))",
                    }}
                  />

                  <div className="relative flex h-36 flex-col justify-between p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/80">
                        {v.tag}
                      </span>
                      <span className="text-[11px] text-white/80">{v.minutes} min</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-xs text-white/80">YouTube</div>

                      <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/15 bg-white/15 backdrop-blur transition group-hover:bg-white/20">
                        <span className="text-white">▶</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="text-sm font-medium tracking-tight">{v.title}</div>

                  <p className="mt-1.5 text-sm leading-[1.7]" style={{ color: PALETTE.inkSoft }}>
                    {v.note}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs transition-opacity group-hover:opacity-80" style={{ color: PALETTE.inkMuted }}>
                      Watch
                    </span>

                    <span
                      className="text-xs font-medium uppercase tracking-[0.22em] transition-opacity group-hover:opacity-80"
                      style={{ color: "rgba(107,100,86,0.85)" }}
                    >
                      Open ↗
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </a>
        ))}
      </div>
    </section>
  );
}
