import Eyebrow from "../ui/Eyebrow";
import Btn from "../ui/Btn";
import SignalOrb from "./SignalOrb";
import { HERO_STATS } from "../data";

export default function Hero({ go }) {
  return (
    <section
      className="text-white py-[90px] max-md:py-16"
      style={{
        background:
          "radial-gradient(ellipse 900px 500px at 85% -10%, rgba(34,211,238,0.16), transparent 60%), radial-gradient(ellipse 700px 500px at 0% 100%, rgba(59,130,246,0.14), transparent 60%), linear-gradient(180deg,#06101f,#0c1e36 60%,#06101f)",
      }}
    >
      <div className="max-w-[1180px] mx-auto px-7 grid grid-cols-[1.05fr_0.95fr] gap-[50px] items-center max-lg:grid-cols-1">
        <div>
          <Eyebrow>Telecom Infrastructure & ISP</Eyebrow>
          <h1
            className="font-display font-bold leading-[1.07] mt-4 mb-5"
            style={{ fontSize: "clamp(34px,4.6vw,56px)" }}
          >
            Fast, Reliable &{" "}
            <span className="text-cyber-400">High-Speed Internet</span> Solutions
          </h1>
          <p className="text-[17px] text-white/72 max-w-[520px] mb-8">
            We design, build and operate broadband and fiber networks that keep
            homes, businesses and communities connected — with professional
            installation and round-the-clock support.
          </p>
          <div className="flex gap-[14px] flex-wrap mb-9">
            <span onClick={() => go("contact")}>
              <Btn kind="primary">Get New Connection</Btn>
            </span>
            <span onClick={() => go("plans")}>
              <Btn kind="ghost">View Plans</Btn>
            </span>
          </div>
          <div className="flex gap-8 flex-wrap">
            {HERO_STATS.map(([n, l]) => (
              <div key={l} className="border-l-2 border-cyber-400/40 pl-[14px]">
                <div className="font-display text-2xl font-bold">{n}</div>
                <div className="text-[12px] text-white/50 uppercase">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <SignalOrb />
      </div>
    </section>
  );
}
