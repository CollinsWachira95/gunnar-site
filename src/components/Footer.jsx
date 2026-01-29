import { PALETTE } from "../styles/theme";

export default function Footer() {
  return (
    <footer className="border-t py-10" style={{ borderColor: PALETTE.line, backgroundColor: "rgba(253,252,249,0.60)" }}>
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 md:flex-row">
        <div>
          <div className="text-sm" style={{ color: PALETTE.inkSoft }}>
            © {new Date().getFullYear()} Gunnar Schuster
          </div>
          <div className="mt-2 max-w-md text-xs leading-[1.7]" style={{ color: PALETTE.inkMuted }}>
            Educational content only. Nothing here is financial advice.
          </div>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium uppercase tracking-[0.28em]" style={{ color: PALETTE.inkMuted }}>
          <a href="#" className="hover:opacity-80">Impressum</a>
          <a href="#" className="hover:opacity-80">Datenschutz</a>
          <a href="#" className="hover:opacity-80">Disclaimer</a>
        </div>
      </div>
    </footer>
  );
}
