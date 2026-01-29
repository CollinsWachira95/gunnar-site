import { PALETTE } from "../styles/theme.js";

export default function Card({ children }) {
  return (
    <div
      className="
        relative
        rounded-3xl
        border
        bg-white
        shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_20px_rgba(0,0,0,0.03)]
        transition-shadow
        duration-300
        hover:shadow-[0_2px_0_rgba(0,0,0,0.04),0_16px_40px_rgba(0,0,0,0.08)]
      "
      style={{
        borderColor: PALETTE.line,
        backgroundColor: "rgba(253,252,249,0.92)",
      }}
    >
      {children}
    </div>
  );
}
