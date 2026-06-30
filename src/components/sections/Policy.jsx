import Tilt from "../ui/Tilt";

const TERMS = [
  "Internet availability depends on network coverage in your area.",
  "Installation charges and plans may vary by location and package.",
  "Customers must provide accurate and correct details when applying.",
  "Services must be used in accordance with our applicable usage rules.",
];

export default function Policy() {
  return (
    <section className="py-[70px] max-md:py-14 bg-[#e8edf4]">
      <div className="max-w-[1180px] mx-auto px-7 grid grid-cols-2 gap-9 max-md:grid-cols-1">
        <Tilt
          max={5}
          className="bg-card rounded-[16px] p-8 border border-[#dfe6ee]"
        >
          <h3 className="text-[19px] mb-[14px] font-display font-bold text-cyber-900">
            Privacy Policy
          </h3>
          <p className="text-[14.5px] text-text-muted mb-3">
            Customer information collected through this website is used only for
            providing internet services, support and communication. We handle
            customer data securely and never share it with unauthorized parties.
          </p>
          <p className="text-[14.5px] text-text-muted">
            Information may include name, contact details and address, used
            solely to process connection requests, deliver support and send
            service-related updates.
          </p>
        </Tilt>

        <Tilt
          max={5}
          className="bg-card rounded-[16px] p-8 border border-[#dfe6ee]"
        >
          <h3 className="text-[19px] mb-[14px] font-display font-bold text-cyber-900">
            Terms &amp; Conditions
          </h3>
          <ul className="pl-[18px] m-0">
            {TERMS.map((t) => (
              <li
                key={t}
                className="text-[14.5px] text-text-muted mb-2"
              >
                {t}
              </li>
            ))}
          </ul>
        </Tilt>
      </div>
    </section>
  );
}
