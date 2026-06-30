import { useState } from "react";
import SectionHead from "../ui/SectionHead";
import Tilt from "../ui/Tilt";
import Btn from "../ui/Btn";
import { PLANS } from "../data";

export default function Plans({ go }) {
  const [type, setType] = useState("home");
  const visible = PLANS.filter((plan) => plan.type === type);

  return (
    <section className="py-[70px] max-md:py-14 bg-white">
      <div className="max-w-[1180px] mx-auto px-7">
        <div className="flex justify-between items-end gap-6 mb-8 max-lg:block">
          <SectionHead
            dark
            eyebrow="Plans"
            title="Flexible plans for real-world usage"
            desc="Switch between home and business plans. Every card is rendered from the plan data, so packages stay easy to update."
          />
        </div>

        <div
          role="tablist"
          aria-label="Plan type"
          className="inline-flex gap-2 p-[6px] rounded-full bg-cyber-50 mb-12 max-lg:mb-7"
        >
          {["home", "business"].map((item) => {
            const active = type === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setType(item)}
                className={`border-none rounded-full px-4 py-[10px] cursor-pointer font-sans font-bold text-[13px] capitalize transition-all ${
                  active
                    ? "bg-cyber-800 text-white shadow-[0_10px_24px_rgba(6,16,31,0.16)]"
                    : "bg-transparent text-[#4f5f73]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {visible.map((plan) => (
            <Tilt
              key={plan.label}
              max={8}
              className="bg-card rounded-[14px] p-7"
              style={{
                border: plan.popular
                  ? "1px solid rgba(34,211,238,0.65)"
                  : "1px solid var(--color-card-border)",
                boxShadow: plan.popular
                  ? "0 22px 50px rgba(34,211,238,0.14)"
                  : "0 18px 44px rgba(10,20,35,0.06)",
              }}
            >
              <div className="text-[12px] font-extrabold tracking-[0.1em] uppercase text-cyber-300">
                {plan.label}
                {plan.popular && (
                  <span className="ml-1 text-cyber-400">- Popular</span>
                )}
              </div>
              <div className="font-display text-[34px] leading-[1.1] font-bold mt-[10px] mb-1 text-cyber-800">
                {plan.speed}
              </div>
              <p className="text-[#4f5f73] font-bold mb-[18px]">{plan.price}</p>
              <ul className="grid gap-[10px] mb-6 list-none m-0 p-0">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-2 items-start text-text-muted text-[14px]"
                  >
                    <span className="w-[7px] h-[7px] rounded-full bg-cyber-400 mt-[8px] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Btn kind="dark" onClick={() => go("contact")}>
                Enquire Now
              </Btn>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
