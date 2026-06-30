export default function Field({ label, name, placeholder, type }) {
  return (
    <div>
      <label className="block text-[13px] text-white/50 mb-[7px]">{label}</label>
      <input
        required
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full bg-white/4 border border-white/10 rounded-[10px] p-[13px] text-white font-sans text-[14.5px] placeholder:text-white/30"
      />
    </div>
  );
}
