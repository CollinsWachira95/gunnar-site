import { PALETTE } from "../styles/theme";

export default function Note() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="rounded-3xl border p-6 shadow-sm" style={{ borderColor: PALETTE.line, backgroundColor: "rgba(253,252,249,0.85)" }}>
        <div className="flex items-start gap-4">
          <div
            className="grid h-10 w-10 place-items-center rounded-2xl border"
            style={{ borderColor: PALETTE.line, backgroundImage: "linear-gradient(135deg, rgba(201,162,77,0.18), rgba(253,252,249,0.8))" }}
          >
            <span className="text-sm">✦</span>
          </div>
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.35em]" style={{ color: "rgba(107,100,86,0.85)" }}>
              Note
            </div>
            <p className="mt-2 max-w-3xl leading-[1.7]" style={{ color: "#2a2419" }}>
              Most losses in crypto come from structure and behavior, not from a lack of information. The goal here is to reduce avoidable mistakes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
