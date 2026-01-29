import { PALETTE } from "./styles/theme.js";

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Method from "./components/Method.jsx";
import Note from "./components/Note.jsx";
import Archive from "./components/Archive.jsx";
import Author from "./components/Author.jsx";
import Subscribe from "./components/Subscribe.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div
      className="min-h-screen antialiased"
      style={{
        backgroundColor: PALETTE.paper,
        color: PALETTE.ink,
        fontFamily: "Canela, 'Libre Baskerville', Georgia, serif",
      }}
    >
      <Header />

      <main className="relative">
        
        <Method />
         <Author />
        <Archive />
        <Note />
       
        <Subscribe />
      </main>

      <Footer />
    </div>
  );
}
