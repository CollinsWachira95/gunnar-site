import { PALETTE } from "../styles/theme.js";
import Badge from "./Badge.jsx";
import Card from "./Card.jsx";

export default function Author() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-14">
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.35em]" style={{ color: "rgba(107,100,86,0.85)" }}>
            Author
          </div>
          <h2 className="mt-3 text-[1.85rem] font-normal italic tracking-[-0.01em]">Calm work in a noisy space.</h2>
          <p className="mt-3 leading-[1.7] max-width : 704px" style={{ color: PALETTE.inkSoft }}>
            I started with curiosity — and learned that most failures here are behavioral. My focus is clarity, risk awareness, and tools that help you think under uncertainty.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge>Risk-first</Badge>
            <Badge>Security</Badge>
            <Badge>Long-term</Badge>
          </div>
        </div>

        <Card>
          <div className="p-6">
            <div
              className="rounded-2xl border p-5"
              style={{
                borderColor: PALETTE.line,
                backgroundImage:
                  "linear-gradient(135deg, rgba(253,252,249,1), rgba(246,241,230,0.6), rgba(239,227,198,0.6))",
              }}
            >
              <div className="text-xs font-medium uppercase tracking-[0.28em]" style={{ color: PALETTE.inkMuted }}>
                Principles
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-[1.7]" style={{ color: "#2a2419" }}>
                <li className="flex gap-3">
                  <span style={{ color: PALETTE.gold }}>✓</span>
                  Prefer durable explanations over daily takes.
                </li>
                <li className="flex gap-3">
                  <span style={{ color: PALETTE.gold }}>✓</span>
                  Learn custody and risk before chasing returns.
                </li>
                <li className="flex gap-3">
                  <span style={{ color: PALETTE.gold }}>✓</span>
                  Time horizon is a strategy, not a vibe.
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
