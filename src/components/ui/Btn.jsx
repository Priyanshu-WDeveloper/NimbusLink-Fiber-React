const variants = {
  primary: "bg-cyber-400 text-cyber-800 hover:bg-cyber-500",
  ghost: "bg-transparent text-white border border-white/28 hover:bg-white/8",
  dark: "bg-cyber-800 text-white hover:bg-cyber-700",
};

export default function Btn({ children, kind = "primary", onClick, type = "button", className = "" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-6 py-[13px] rounded-full font-semibold text-[14.5px] cursor-pointer font-sans transition-all duration-200 hover:-translate-y-0.5 ${variants[kind]} ${className}`}
    >
      {children}
    </button>
  );
}
