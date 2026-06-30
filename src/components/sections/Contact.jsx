import { useState } from "react";
import Eyebrow from "../ui/Eyebrow";
import Tilt from "../ui/Tilt";
import Btn from "../ui/Btn";
import Field from "../ui/Field";
import Icon from "../ui/Icon";
import paths, { CONTACT_OPTIONS } from "../data";

export default function Contact() {
  const [submission, setSubmission] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSubmission({
      name: data.get("name")?.toString().trim() || "there",
      service: data.get("service")?.toString() || "connection request",
      area: data.get("area")?.toString().trim() || "your area",
    });
    e.currentTarget.reset();
  };

  return (
    <section className="py-[70px] max-md:py-14 bg-cyber-800 text-white">
      <div className="max-w-[1180px] mx-auto px-7 grid grid-cols-[1fr_1fr] gap-14 max-lg:grid-cols-1">
        <div>
          <Eyebrow>Get In Touch</Eyebrow>
          <h2
            className="font-display font-bold mt-[14px] mb-[18px]"
            style={{ fontSize: "clamp(24px,3vw,32px)" }}
          >
            Let&apos;s get you connected
          </h2>
          <p className="text-white/72 text-[15.5px] mb-7 max-w-[440px]">
            Send us your details for a new connection, a service query, or
            general support — our team replies within one business day.
          </p>

          <div className="flex flex-col gap-[22px]">
            {[
              [paths.phone, "Phone", "+91 98765 43210"],
              [paths.mail, "Email", "support@nimbuslink.net"],
              [paths.pin, "Office", "4th Floor, Tech Tower, Ranjit Avenue, Amritsar"],
            ].map(([icon, l, v]) => (
              <div key={l} className="flex gap-4 items-start">
                <div className="w-[40px] h-[40px] rounded-[10px] bg-cyber-400/10 flex items-center justify-center text-cyber-400 shrink-0">
                  <Icon path={icon} size={18} />
                </div>
                <div>
                  <h4 className="text-[13px] text-white/50 uppercase mb-1">
                    {l}
                  </h4>
                  <p className="text-[15.5px]">{v}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Tilt
          max={4}
          glare={false}
          className="bg-white/3 border border-white/10 rounded-[16px] p-7"
        >
          {submission ? (
            <div className="text-center py-10" aria-live="polite">
              <h3 className="mb-[10px] text-white">Request received</h3>
              <p className="text-white/72 text-[14.5px] mb-[22px]">
                Thanks, {submission.name.split(/\s+/)[0]}. Our team will review
                your {submission.service.toLowerCase()} request for{" "}
                {submission.area} and contact you within one business day.
              </p>
              <Btn kind="ghost" onClick={() => setSubmission(null)}>
                Send Another Request
              </Btn>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <Field label="Name" name="name" placeholder="Your full name" type="text" />
                <Field label="Mobile Number" name="mobile" placeholder="10-digit mobile number" type="tel" />
              </div>
              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <div>
                  <label className="block text-[13px] text-white/50 mb-[7px]">
                    Service Interest
                  </label>
                  <select
                    required
                    name="service"
                    defaultValue=""
                    className="w-full bg-white/4 border border-white/10 rounded-[10px] p-[13px] text-white font-sans text-[14.5px]"
                  >
                    <option value="" className="text-cyber-800">Select a service</option>
                    {CONTACT_OPTIONS.map((opt) => (
                      <option key={opt} className="text-cyber-800">{opt}</option>
                    ))}
                  </select>
                </div>
                <Field label="Area / PIN Code" name="area" placeholder="Your location" type="text" />
              </div>
              <Field label="Email" name="email" placeholder="you@example.com" type="email" />
              <div>
                <label className="block text-[13px] text-white/50 mb-[7px]">Message</label>
                <textarea
                  required
                  name="message"
                  placeholder="Tell us about your connection needs"
                  className="w-full min-h-[110px] bg-white/4 border border-white/10 rounded-[10px] p-[13px] text-white font-sans text-[14.5px] placeholder:text-white/30"
                />
              </div>
              <span>
                <Btn type="submit" kind="primary">Submit Request</Btn>
              </span>
            </form>
          )}
        </Tilt>
      </div>
    </section>
  );
}
