import { NAV } from "../data";
import Logo from "../ui/Logo";

export default function Footer({ go }) {
  const quickLinks = ["about", "services", "plans", "process", "coverage"];
  const supportLinks = ["support", "contact", "policy"];

  return (
    <footer className="bg-cyber-700 text-white/72 pt-15 pb-7">
      <div className="max-w-[1180px] mx-auto px-7">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-10 mb-11 max-md:grid-cols-2 max-sm:grid-cols-1">
          <div>
            <Logo size={32} />
            <p className="text-[14px] text-white/50 mt-[14px] max-w-[280px]">
              Telecom infrastructure and fiber internet provider connecting homes, businesses and communities.
            </p>
          </div>

          <div>
            <h5 className="text-[13px] uppercase tracking-[0.08em] text-white mb-4">Quick Links</h5>
            {quickLinks.map((id) => (
              <a
                key={id}
                onClick={() => go(id)}
                className="block text-[14px] mb-[10px] cursor-pointer hover:text-white transition-colors"
              >
                {NAV.find((n) => n.id === id)?.label}
              </a>
            ))}
          </div>

          <div>
            <h5 className="text-[13px] uppercase tracking-[0.08em] text-white mb-4">Support</h5>
            {supportLinks.map((id) => (
              <a
                key={id}
                onClick={() => go(id)}
                className="block text-[14px] mb-[10px] cursor-pointer hover:text-white transition-colors"
              >
                {id === "policy" ? "Privacy & Terms" : NAV.find((n) => n.id === id)?.label}
              </a>
            ))}
          </div>

          <div>
            <h5 className="text-[13px] uppercase tracking-[0.08em] text-white mb-4">Contact</h5>
            <p className="text-[14px] mb-2">+91 98765 43210</p>
            <p className="text-[14px] mb-2">support@nimbuslink.net</p>
            <p className="text-[14px]">Ranjit Avenue, Amritsar, Punjab</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-[22px] flex justify-between flex-wrap gap-[10px] text-[13px] text-white/50">
          <span>&copy; {new Date().getFullYear()} NimbusLink Telecom Pvt. Ltd. All rights reserved.</span>
          <span>Designed for reliable connectivity.</span>
        </div>
      </div>
    </footer>
  );
}
