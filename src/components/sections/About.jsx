import Eyebrow from "../ui/Eyebrow";
import Tilt from "../ui/Tilt";
import Icon from "../ui/Icon";
import { ABOUT_POINTS } from "../data";
import paths from "../data";

export default function About() {
  return (
    <section className="py-[70px] max-md:py-14 bg-surface">
      <div className="max-w-[1180px] mx-auto px-7 grid grid-cols-[0.9fr_1.1fr] gap-14 max-md:grid-cols-1">
        <Tilt
          max={8}
          className="rounded-[16px] flex items-center justify-center aspect-[4/5]"
          style={{
            background: "linear-gradient(160deg,#0c1e36,#14304f)",
          }}
        >
          <Icon path={paths.fiber} size={70} />
        </Tilt>

        <div>
          <Eyebrow dark>About NimbusLink</Eyebrow>
          <h2
            className="font-display font-bold mt-[14px] mb-[18px] text-cyber-900"
            style={{ fontSize: "clamp(26px,3.4vw,36px)" }}
          >
            Telecom infrastructure built for the way people actually connect
          </h2>
          <p className="text-[#56657a] text-[15.5px] max-w-[560px] mb-[10px]">
            NimbusLink is a telecom infrastructure provider delivering reliable
            internet connectivity through our own fiber network. We design, lay
            and maintain the physical backbone — fiber cables, distribution
            nodes and last-mile connections — so homes, businesses and
            communities stay online with consistent speed.
          </p>

          <div className="grid gap-5 mt-6">
            {ABOUT_POINTS.map((p) => (
              <Tilt
                key={p.t}
                max={6}
                className="flex gap-4 items-start rounded-[12px] p-[14px] bg-card border border-card-border"
              >
                <div className="w-[42px] h-[42px] rounded-[10px] bg-cyber-50 flex items-center justify-center shrink-0 text-cyber-300">
                  <Icon path={p.icon} size={20} />
                </div>
                <div>
                  <h4 className="text-[16px] mb-1 text-cyber-900">{p.t}</h4>
                  <p className="text-[14.5px] text-text-muted">{p.d}</p>
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
