import { PALETTE } from "../styles/theme.js";
import Badge from "./Badge.jsx";
import Card from "./Card.jsx";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-20 pb-14">
      <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-width: 44rem">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Low-noise crypto education</Badge>
            <span className="text-xs" style={{ color: PALETTE.inkMuted }}>
              Berlin • Notes + videos
            </span>
          </div>

          <h1 className="mt-6 text-[2.9rem] font-normal italic leading-[1.05] tracking-[-0.015em] md:text-[3.4rem]">
            Clear thinking for an irrational market.
          </h1>

          <p className="mt-6 text-[1.05rem] leading-[1.7] max-w-xl" style={{ color: PALETTE.inkSoft }}>
            Bitcoin, crypto markets, and risk — explained with frameworks and practical decision tools. No hype. No promises.
          </p>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <button
              className="w-full rounded-full px-6 py-3 text-sm font-medium text-white shadow-sm sm:w-auto"
              style={{ backgroundColor: PALETTE.deep }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = PALETTE.deepHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = PALETTE.deep)}
            >
              Start with the free guide
            </button>

            <button
              className="w-full rounded-full border px-6 py-3 text-sm font-medium shadow-sm transition hover:shadow-md sm:w-auto"
              style={{
                borderColor: PALETTE.line,
                backgroundColor: "rgba(253,252,249,0.92)",
                color: PALETTE.ink,
              }}
            >
              Watch on YouTube
            </button>
          </div>
        </div>

        {/* Right column wrapper so the halo can sit behind the card */}
        <div className="relative">
          {/* Subtle halo (premium: calmer + anchored, not shouty) */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 top-1/2 hidden height: 420px width :520px -translate-y-1/2 rounded-full border lg:block"
            style={{
              borderColor: "rgba(230,220,200,0.55)",
              backgroundImage: "radial-gradient(circle at 30% 30%, rgba(201,162,77,0.06), transparent 55%)",
            }}
          />

          {/* Hero visual */}
          <Card>
            <div className="p-5 relative">
              <div
                className="overflow-hidden rounded-2xl border bg-linear-to-br"
                style={{
                  borderColor: PALETTE.line,
                  backgroundImage:
                    "linear-gradient(135deg, rgba(246,241,230,1), rgba(255,255,255,1), rgba(239,227,198,1))",
                }}
              >
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-medium uppercase tracking-[0.28em]" style={{ color: PALETTE.inkMuted }}>
                      Featured
                    </div>
                    <span className="text-xs" style={{ color: PALETTE.inkMuted }}>
                      Video
                    </span>
                  </div>

                  <div className="mt-4 text-lg font-medium tracking-tight">
                    The mental model that prevents most mistakes
                  </div>

                  <p className="mt-2 text-sm leading-[1.7]" style={{ color: PALETTE.inkSoft }}>
                    A short, practical framework for risk, custody, and time horizon.
                  </p>

                  <div className="mt-5 flex items-center gap-3">
                    <button
                      className="rounded-full px-4 py-2 text-sm font-medium text-white"
                      style={{ backgroundColor: PALETTE.deep }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = PALETTE.deepHover)}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = PALETTE.deep)}
                    >
                      Play
                    </button>

                    <span className="text-xs" style={{ color: PALETTE.inkMuted }}>
                      16 min • Markets
                    </span>
                  </div>
                </div>

                <div
                  className="h-36"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 30% 30%, rgba(201,162,77,0.24), transparent 55%), radial-gradient(circle at 75% 35%, rgba(28,26,22,0.14), transparent 60%), radial-gradient(circle at 50% 95%, rgba(201,162,77,0.10), transparent 60%)",
                  }}
                />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
