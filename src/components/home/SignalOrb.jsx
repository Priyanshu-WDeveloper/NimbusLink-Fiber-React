import Icon from "../ui/Icon";
import paths from "../data";

export default function SignalOrb() {
  return (
    <div className="perspective-[1100px] w-full h-[380px] flex items-center justify-center">
      <div className="w-[320px] h-[320px] relative animate-spin3d" style={{ transformStyle: "preserve-3d" }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-full border border-cyber-400/40"
            style={{
              transform: `rotateX(${60 * (i + 1)}deg) rotateZ(${i * 30}deg)`,
              boxShadow: "0 0 30px rgba(34,211,238,0.08)",
            }}
          />
        ))}
        <div
          className="absolute inset-[35%] rounded-full flex items-center justify-center border border-cyber-500/50"
          style={{
            transform: "translateZ(40px)",
            background: "linear-gradient(135deg,#0c1e36,#14304f)",
            boxShadow: "0 20px 50px rgba(0,0,0,0.5), inset 0 0 30px rgba(34,211,238,0.15)",
          }}
        >
          <Icon path={paths.fiber} size={34} />
        </div>
      </div>
    </div>
  );
}
