import SectionHead from "../ui/SectionHead";
import Tilt from "../ui/Tilt";
import Icon from "../ui/Icon";
import { SERVICES } from "../data";

export default function Services() {
  return (
    <section className="py-[70px] max-md:py-14 bg-cyber-800">
      <div className="max-w-[1180px] mx-auto px-7">
        <SectionHead
          eyebrow="Our Services"
          title="Connectivity solutions for every kind of space"
          desc="Whether it's a single household or a multi-floor office, our network is built to deliver the right plan."
        />
        <div className="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {SERVICES.map((s) => (
            <Tilt
              key={s.num}
              max={12}
              className="bg-white/3 border border-white/10 rounded-[14px] p-7"
            >
              <span className="font-mono text-[12px] text-cyber-400">
                {s.num}
              </span>
              <div className="w-[46px] h-[46px] rounded-[12px] bg-linear-to-br from-cyber-400/18 to-cyber-300/14 flex items-center justify-center my-4 text-cyber-500">
                <Icon path={s.icon} size={22} />
              </div>
              <h3 className="text-[18px] mb-[10px] text-white font-display">
                {s.title}
              </h3>
              <p className="text-[14px] text-white/72">{s.desc}</p>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
