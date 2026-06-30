import { useState } from "react";
import Eyebrow from "../ui/Eyebrow";
import Btn from "../ui/Btn";
import Tilt from "../ui/Tilt";
import SignalOrb from "../home/SignalOrb";
import { COVERAGE_TAGS, COVERAGE_AREAS } from "../data";

export default function Coverage() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState({
    tone: "idle",
    text: "Try Ranjit Avenue, Model Town, Civil Lines, or 143001.",
  });

  const check = (e) => {
    e.preventDefault();
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      setResult({ tone: "idle", text: "Enter an area or PIN code to check availability." });
      return;
    }
    const match = COVERAGE_AREAS.find((area) => {
      const values = [area.name, area.pin, ...area.aliases].map((v) => v.toLowerCase());
      return values.some((v) => v === normalized || v.includes(normalized) || normalized.includes(v));
    });
    setResult(
      match
        ? { tone: "success", text: `${match.name} is in our active service map. Expect a ${match.eta}.` }
        : { tone: "pending", text: "We do not have confirmed coverage for this location yet. Send a request and our team will verify feasibility." },
    );
  };

  return (
    <section className="py-[70px] max-md:py-14 bg-cyber-600 text-white">
      <div className="max-w-[1180px] mx-auto px-7 flex items-center gap-14 max-md:flex-col">
        <div className="flex-[0_0_320px] max-md:flex-none max-md:w-full">
          <Tilt max={14} className="rounded-full">
            <SignalOrb />
          </Tilt>
        </div>

        <div className="flex-1">
          <Eyebrow>Coverage</Eyebrow>
          <h2
            className="font-display font-bold mt-4 mb-4"
            style={{ fontSize: "clamp(24px,3vw,32px)" }}
          >
            Wherever the connection needs to reach
          </h2>
          <p className="text-white/72 text-[16px] max-w-[520px] mb-6">
            We provide internet connectivity solutions for homes, offices and
            businesses through our reliable telecom network — expanding fiber
            coverage neighbourhood by neighbourhood.
          </p>

          <div className="flex gap-[10px] flex-wrap mb-[22px]">
            {COVERAGE_TAGS.map((t) => (
              <span
                key={t}
                className="font-mono text-[12px] px-[14px] py-[7px] rounded-full border border-cyber-400/35 text-cyber-500 uppercase"
              >
                {t}
              </span>
            ))}
          </div>

          <form
            onSubmit={check}
            className="max-w-[520px] p-[18px] rounded-[14px] bg-white/5 border border-white/10"
          >
            <div className="flex gap-[10px] max-sm:flex-col">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter area or PIN code"
                aria-label="Area or PIN code"
                className="flex-1 min-w-0 bg-white/6 border border-white/10 rounded-full text-white px-4 py-[13px] font-sans text-[14.5px] placeholder:text-white/30"
              />
              <Btn type="submit" kind="primary">Check</Btn>
            </div>
            <p
              aria-live="polite"
              className={`mt-3 text-[14px] ${
                result.tone === "success" ? "text-[#dffcff]" : "text-white/72"
              }`}
            >
              {result.text}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
