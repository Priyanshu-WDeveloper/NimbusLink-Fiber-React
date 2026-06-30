import { useState } from "react";
import { PAGES } from "./components/data";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/home/Hero";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Plans from "./components/sections/Plans";
import Process from "./components/sections/Process";
import Coverage from "./components/sections/Coverage";
import Support from "./components/sections/Support";
import Contact from "./components/sections/Contact";
import Policy from "./components/sections/Policy";
import "./index.css";

const PageMap = {
  home: Hero,
  about: About,
  services: Services,
  plans: Plans,
  process: Process,
  coverage: Coverage,
  support: Support,
  contact: Contact,
  policy: Policy,
};

export default function App() {
  const [page, setPage] = useState("home");
  const go = (id) => {
    if (!PAGES.includes(id)) return;
    setPage(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const PageComponent = PageMap[page];

  return (
    <div className="font-sans bg-surface">
      <Navbar page={page} go={go} />
      <main key={page} className="animate-fade-in">
        <PageComponent go={go} />
      </main>
      <Footer go={go} />

      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-[26px] right-[26px] z-200 w-14 h-14 rounded-full flex items-center justify-center shadow-[0_10px_28px_rgba(37,211,102,0.4)] transition-all duration-200 hover:scale-110 hover:shadow-[0_14px_36px_rgba(37,211,102,0.5)] group"
        style={{ background: "#25D366" }}
        aria-label="Contact on WhatsApp"
      >
        <svg viewBox="0 0 32 32" width="26" height="26" fill="#fff">
          <path d="M16.04 3C9.4 3 4 8.36 4 14.96c0 2.2.6 4.27 1.66 6.06L4 29l8.2-1.6a13 13 0 0 0 3.84.58c6.64 0 12.04-5.36 12.04-11.96C28.08 8.36 22.68 3 16.04 3zm0 21.7c-1.3 0-2.58-.27-3.74-.78l-.27-.12-4.86.95.97-4.74-.18-.28a9.66 9.66 0 0 1-1.5-5.13C6.46 9.65 10.7 5.43 16.04 5.43c5.34 0 9.58 4.22 9.58 9.53 0 5.31-4.3 9.74-9.58 9.74zm5.27-7.13c-.29-.14-1.7-.84-1.96-.93-.26-.1-.45-.14-.64.14-.19.28-.74.93-.9 1.12-.17.19-.33.21-.62.07-.29-.14-1.2-.44-2.3-1.41-.85-.76-1.42-1.7-1.59-1.98-.17-.29-.02-.45.13-.59.13-.13.29-.33.43-.5.14-.17.19-.28.29-.47.1-.19.05-.36-.02-.5-.07-.14-.64-1.54-.88-2.1-.23-.55-.46-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.39s1.02 2.78 1.16 2.97c.14.19 2 3.05 4.84 4.27.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.11.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33z" />
        </svg>
        <span className="absolute -top-10 right-0 bg-cyber-800 text-white text-[12px] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
