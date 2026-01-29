import { PALETTE } from "../styles/theme";
import Card from "../components/Card";

export default function Subscribe() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-14">
      <Card>
        <div className="p-8 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div className="max-w-xl">
              <div className="text-[11px] font-medium uppercase tracking-[0.35em]" style={{ color: "rgba(107,100,86,0.85)" }}>
                Subscribe
              </div>
              <h2 className="mt-3 text-[2rem] font-normal italic tracking-[-0.01em]">One short note per week.</h2>
              <p className="mt-3 leading-[1.7]" style={{ color: PALETTE.inkSoft }}>
                A compact summary of what changed, what didn’t, and what’s worth thinking about. No hype. Unsubscribe anytime.
              </p>
            </div>

            <div className="w-full sm:w-auto">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  placeholder="Email address"
                  className="w-full rounded-full border bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 sm:w-72"
                  style={{ borderColor: PALETTE.line }}
                />
                <button
                  className="rounded-full px-6 py-3 text-sm font-medium text-white shadow-sm"
                  style={{ backgroundColor: PALETTE.deep }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = PALETTE.deepHover)}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = PALETTE.deep)}
                >
                  Subscribe
                </button>
              </div>
              <p className="mt-3 text-xs leading-[1.7]" style={{ color: PALETTE.inkMuted }}>
                No tracking pixels. No spam. 1 email/week.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
