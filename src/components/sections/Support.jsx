import SectionHead from "../ui/SectionHead";
import Tilt from "../ui/Tilt";
import Icon from "../ui/Icon";
import Btn from "../ui/Btn";
import { SUPPORT, FAQS } from "../data";
import paths from "../data";

export default function Support({ go }) {
  return (
    <section className="py-[70px] max-md:py-14 bg-surface">
      <div className="max-w-[1180px] mx-auto px-7">
        <SectionHead
          dark
          eyebrow="Customer Support"
          title="Help, whenever the connection needs it"
        />

        <div className="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {SUPPORT.map((s) => (
            <Tilt
              key={s.title}
              max={10}
              className="bg-card border border-card-border rounded-[14px] p-6"
            >
              <div className="w-[38px] h-[38px] rounded-[10px] bg-cyber-50 flex items-center justify-center mb-4 text-cyber-300">
                <Icon path={s.icon} size={18} />
              </div>
              <h4 className="text-[15.5px] mb-2 text-cyber-900">{s.title}</h4>
              <p className="text-[13.5px] text-text-muted">{s.desc}</p>
            </Tilt>
          ))}
        </div>

        <div className="grid gap-3 mt-8">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="bg-card border border-card-border rounded-[14px] px-[18px]"
            >
              <summary className="cursor-pointer py-[18px] font-bold text-cyber-800">
                {item.q}
              </summary>
              <p className="text-text-muted text-[14.5px] pb-[18px]">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-9">
          <span onClick={() => go("contact")}>
            <Btn kind="dark">
              Reach Out to Us{" "}
              <Icon path={paths.arrow} size={16} />
            </Btn>
          </span>
        </div>
      </div>
    </section>
  );
}
