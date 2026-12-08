export default function LoginBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-40 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-white/[0.045] blur-[120px]" />
      <div className="absolute -bottom-48 -right-32 size-96 rounded-full bg-white/[0.025] blur-[110px]" />
      <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(var(--foreground)_0.6px,transparent_0.6px)] [background-size:24px_24px]" />
    </div>
  );
}
