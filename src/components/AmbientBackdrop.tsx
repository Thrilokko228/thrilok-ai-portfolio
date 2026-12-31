/**
 * Subtle GPU-composited ambient aurora orbs for visual depth without hurting scroll FPS.
 */
export function AmbientBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Top-left electric blue glow */}
      <div
        className="ambient-orb-1 absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full opacity-[0.18] blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.9) 0%, rgba(34,211,238,0.25) 45%, transparent 72%)',
        }}
      />

      {/* Mid-right violet glow */}
      <div
        className="ambient-orb-2 absolute top-[32%] -right-48 h-[560px] w-[560px] rounded-full opacity-[0.14] blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.9) 0%, rgba(99,102,241,0.3) 45%, transparent 72%)',
        }}
      />

      {/* Lower-left cyan/indigo subtle pool */}
      <div
        className="ambient-orb-3 absolute bottom-[-12%] left-[18%] h-[480px] w-[480px] rounded-full opacity-[0.11] blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.75) 0%, rgba(59,130,246,0.25) 50%, transparent 74%)',
        }}
      />
    </div>
  );
}
