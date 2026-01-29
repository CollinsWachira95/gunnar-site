import { PALETTE } from "../styles/theme.js";

export default function Badge({ children }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs shadow-sm"
      style={{
        borderColor: PALETTE.line,
        backgroundColor: "rgba(253,252,249,0.85)",
        color: PALETTE.inkSoft,
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: PALETTE.gold }} />
      {children}
    </span>
  );
}
