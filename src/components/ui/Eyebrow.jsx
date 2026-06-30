export default function Eyebrow({ children, dark }) {
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.14em] uppercase ${dark ? "text-cyber-300" : "text-cyber-400"}`}>
      <span
        className="w-[7px] h-[7px] rounded-full"
        style={{
          background: dark ? "var(--color-cyber-300)" : "var(--color-cyber-400)",
          boxShadow: "0 0 0 4px rgba(34,211,238,0.18)",
        }}
      />
      {children}
    </span>
  );
}
