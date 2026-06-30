const paths = {
  signal: <path d="M3 12h4l3 9 4-18 3 9h4" />,
  fiber: (
    <>
      <path d="M12 2 2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </>
  ),
  support: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  home: (
    <>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 22V12h6v10" />
    </>
  ),
  building: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V7l8-4v18" />
      <path d="M19 21V11l-6-4" />
      <path d="M9 9h.01M9 12h.01M9 15h.01" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82A1.65 1.65 0 0 0 3 9.09H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </>
  ),
  bolt: <path d="M13 2 3 14h7l-1 8 10-12h-7z" />,
  shield: (
    <>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  team: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
    </>
  ),
  alert: (
    <>
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  ),
  mail: (
    <>
      <path d="M22 6 12 13 2 6" />
      <rect x="2" y="4" width="20" height="16" rx="2" />
    </>
  ),
  pin: (
    <>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  wifi: (
    <>
      <path d="M5 13a11 11 0 0 1 14 0" />
      <path d="M8.5 16.5a6 6 0 0 1 7 0" />
      <circle cx="12" cy="20" r="1.4" />
    </>
  ),
};

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "plans", label: "Plans" },
  { id: "process", label: "Installation" },
  { id: "coverage", label: "Coverage" },
  { id: "support", label: "Support" },
  { id: "contact", label: "Contact" },
];

export const PAGES = [
  "home", "about", "services", "plans",
  "process", "coverage", "support", "contact", "policy",
];

export const SERVICES = [
  { icon: paths.home, num: "01", title: "Home Internet Connection", desc: "High-speed internet for homes — built for online learning, work from home, streaming and everyday browsing." },
  { icon: paths.fiber, num: "02", title: "Fiber Broadband Services", desc: "Fast, stable fiber-optic connections powered by advanced fiber technology with symmetrical speeds." },
  { icon: paths.building, num: "03", title: "Business Internet Solutions", desc: "Dependable, high-capacity internet for offices, shops and enterprises with dedicated bandwidth." },
  { icon: paths.gear, num: "04", title: "Network Installation", desc: "Complete installation covering fiber cable setup, router installation and network configuration." },
];

export const WHY = [
  { icon: paths.bolt, title: "High Speed Internet", desc: "Fiber-backed speeds that hold steady across streaming, gaming and remote work." },
  { icon: paths.fiber, title: "Reliable Network Infrastructure", desc: "Built and maintained end-to-end, so uptime stays consistent across the network." },
  { icon: paths.team, title: "Professional Installation Team", desc: "Trained technicians handle cabling, routing and configuration the right way." },
  { icon: paths.support, title: "Fast Customer Support", desc: "Reach a real person quickly for complaints, queries or technical assistance." },
  { icon: paths.clock, title: "Affordable Internet Plans", desc: "Plans for homes, shops and enterprises designed around real usage needs." },
  { icon: paths.shield, title: "Secure Connectivity", desc: "Network-level safeguards that keep your connection private and protected." },
];

export const PROCESS = [
  { n: "01", title: "Contact Us", desc: "Customer contacts NimbusLink to request a new internet connection." },
  { n: "02", title: "Availability Check", desc: "Our technical team checks fiber and network availability at your location." },
  { n: "03", title: "Installation", desc: "Fiber cable and equipment installation carried out by trained technicians." },
  { n: "04", title: "Activation & Support", desc: "Internet activation followed by onboarding and ongoing customer support." },
];

export const SUPPORT = [
  { icon: paths.alert, title: "Complaint Support", desc: "Report service issues and get them tracked through to resolution." },
  { icon: paths.home, title: "New Connection Support", desc: "Guidance on plans, availability and the installation timeline." },
  { icon: paths.gear, title: "Technical Assistance", desc: "Help with router setup, connectivity drops and speed troubleshooting." },
  { icon: paths.phone, title: "Contact Information", desc: "Reach our team directly by phone, email or the contact form." },
];

export const HERO_STATS = [
  ["1 Gbps", "Max Fiber Speed"],
  ["50k+", "Connections Live"],
  ["99.9%", "Network Uptime"],
  ["24/7", "Customer Support"],
];

export const PLANS = [
  { type: "home", label: "Starter", speed: "100 Mbps", price: "Everyday home use", popular: false, features: ["Unlimited data", "Free router setup", "Streaming-ready latency"] },
  { type: "home", label: "Family Fiber", speed: "300 Mbps", price: "Multiple devices and 4K streaming", popular: true, features: ["Priority installation", "Dual-band Wi-Fi router", "Gaming and work-from-home ready"] },
  { type: "home", label: "Ultra", speed: "1 Gbps", price: "Power users and smart homes", popular: false, features: ["Gigabit fiber speed", "Mesh-ready setup", "Premium support queue"] },
  { type: "business", label: "Office Essential", speed: "200 Mbps", price: "Small offices and shops", popular: false, features: ["Static IP option", "Business-hour support", "Router configuration"] },
  { type: "business", label: "Dedicated Pro", speed: "500 Mbps", price: "Teams and cloud workflows", popular: true, features: ["Dedicated bandwidth", "SLA-ready monitoring", "Priority fault resolution"] },
  { type: "business", label: "Enterprise Fiber", speed: "Custom", price: "Multi-floor and campus networks", popular: false, features: ["Site survey included", "Managed last-mile setup", "Custom redundancy options"] },
];

export const COVERAGE_TAGS = ["Residential Areas", "Commercial Hubs", "Office Parks", "New Developments"];

export const COVERAGE_AREAS = [
  { name: "Ranjit Avenue", pin: "143001", eta: "same-day feasibility check", aliases: ["ranjit avenue", "amritsar"] },
  { name: "Model Town", pin: "143001", eta: "24-hour feasibility check", aliases: ["model town"] },
  { name: "Civil Lines", pin: "143001", eta: "same-day feasibility check", aliases: ["civil lines"] },
  { name: "Airport Road", pin: "143101", eta: "48-hour feasibility check", aliases: ["airport road"] },
];

export const FAQS = [
  { q: "How quickly can a new connection be installed?", a: "Most covered areas can be surveyed within one business day. Installation timing depends on fiber availability and building access." },
  { q: "Can I request business-grade bandwidth?", a: "Yes. Business plans can include dedicated bandwidth, static IP options and priority support depending on location." },
  { q: "What should I do during an outage?", a: "Use the support form or call the team with your registered mobile number so the complaint can be tracked against your account." },
];

export const CONTACT_OPTIONS = ["New home connection", "Business internet", "Fiber installation", "Technical support"];

export const ABOUT_POINTS = [
  { icon: paths.signal, t: "Reliable Connectivity", d: "Carrier-grade infrastructure engineered for consistent uptime, day and night." },
  { icon: paths.fiber, t: "Fiber Network Solutions", d: "End-to-end fiber-optic infrastructure built for high bandwidth and low latency." },
  { icon: paths.support, t: "Quality Customer Support", d: "A dedicated support team for installation, troubleshooting and account queries." },
  { icon: paths.home, t: "Connecting Communities", d: "From single homes to enterprise offices, technology that scales with you." },
];

export default paths;
