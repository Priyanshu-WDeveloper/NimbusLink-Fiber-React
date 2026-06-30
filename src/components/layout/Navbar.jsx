import { useState } from "react";
import { NAV } from "../data";
import Logo from "../ui/Logo";
import Btn from "../ui/Btn";

export default function Navbar({ page, go }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-100 bg-cyber-800/88 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1180px] mx-auto px-7 py-4 flex items-center justify-between">
        <div className="cursor-pointer" onClick={() => go("home")}>
          <Logo />
        </div>

        <nav className="hidden lg:flex gap-7">
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => go(n.id)}
              className={`bg-none border-none font-sans cursor-pointer text-[14.5px] font-medium pb-1 transition-colors ${
                page === n.id
                  ? "text-cyber-400 border-b-2 border-cyber-400"
                  : "text-white/72 border-b-2 border-transparent hover:text-white"
              }`}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex gap-3">
          <span onClick={() => go("contact")}>
            <Btn kind="ghost">Contact Us</Btn>
          </span>
          <span onClick={() => go("contact")}>
            <Btn kind="primary">Get New Connection</Btn>
          </span>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden w-[42px] h-[42px] rounded-[10px] bg-white/6 border border-white/10 text-white text-2xl cursor-pointer"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="px-7 pb-4 flex flex-col gap-3 border-t border-white/10 lg:hidden"
        >
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                go(n.id);
                setOpen(false);
              }}
              className={`bg-none border-none text-left font-sans cursor-pointer text-[15px] py-1 ${
                page === n.id ? "text-cyber-400" : "text-white"
              }`}
            >
              {n.label}
            </button>
          ))}
          <div className="flex gap-2 mt-2 pb-2">
            <span onClick={() => { go("contact"); setOpen(false); }} className="flex-1">
              <Btn kind="ghost" className="w-full justify-center">Contact Us</Btn>
            </span>
            <span onClick={() => { go("contact"); setOpen(false); }} className="flex-1">
              <Btn kind="primary" className="w-full justify-center">Get Connected</Btn>
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
