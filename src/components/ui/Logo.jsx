import Tilt from "./Tilt";
import Icon from "./Icon";
import paths from "../data";

export default function Logo({ size = 34 }) {
  return (
    <span className="inline-flex items-center gap-[10px] font-bold text-[19px] text-white">
      <Tilt
        max={20}
        glare={false}
        className="rounded-[9px] flex items-center justify-center shrink-0"
        style={{
          width: size,
          height: size,
          background: "linear-gradient(135deg,#22d3ee,#3b82f6)",
        }}
      >
        <Icon path={paths.wifi} size={18} />
      </Tilt>
      NimbusLink
    </span>
  );
}
