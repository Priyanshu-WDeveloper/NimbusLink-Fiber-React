import SectionHead from "../ui/SectionHead";
import Tilt from "../ui/Tilt";
import Icon from "../ui/Icon";
import { PROCESS, WHY } from "../data";

export default function Process() {
  return (
    <section className="py-[70px] max-md:py-14 bg-surface">
      <div className="max-w-[1180px] mx-auto px-7">
        <SectionHead
          dark
          eyebrow="Installation Process"
          title="From enquiry to activation, in four steps"
          desc="Our installation process is sequential — each stage clears the way for the next."
        />

        <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {PROCESS.map((s) => (
            <Tilt
              key={s.n}
              max={10}
              className="bg-card border border-card-border rounded-[14px] p-6"
            >
              <div className="w-[52px] h-[52px] rounded-full bg-cyber-800 text-cyber-400 flex items-center justify-center font-display font-bold text-[18px] mb-5">
                {s.n}
              </div>
              <h4 className="text-[16px] mb-2 text-cyber-900">{s.title}</h4>
              <p className="text-[14px] text-text-muted">{s.desc}</p>
            </Tilt>
          ))}
        </div>

        <h3 className="mt-14 text-[22px] font-display font-bold text-cyber-900">
          Why Choose Us
        </h3>

        <div className="grid grid-cols-3 gap-4 mt-[22px] max-lg:grid-cols-2 max-sm:grid-cols-1">
          {WHY.map((w) => (
            <Tilt
              key={w.title}
              max={8}
              className="bg-card border border-card-border rounded-[14px] p-6"
            >
              <div className="text-cyber-300 mb-[14px]">
                <Icon path={w.icon} size={30} />
              </div>
              <h4 className="text-[16px] mb-2 text-cyber-900">{w.title}</h4>
              <p className="text-[14px] text-text-muted">{w.desc}</p>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
