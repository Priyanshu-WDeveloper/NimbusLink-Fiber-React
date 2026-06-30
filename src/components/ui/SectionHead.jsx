import Eyebrow from "./Eyebrow";

export default function SectionHead({ eyebrow, title, desc, dark }) {
  return (
    <div className="max-w-[640px] mb-12">
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-[14px] mb-0 font-display font-bold ${dark ? "text-cyber-900" : "text-white"}`}
        style={{ fontSize: "clamp(26px,3.4vw,38px)" }}
      >
        {title}
      </h2>
      {desc && (
        <p className={`text-[15.5px] mt-[10px] ${dark ? "text-[#56657a]" : "text-white/72"}`}>
          {desc}
        </p>
      )}
    </div>
  );
}
