/** Fixed pastel orbs — sits behind all pages (aura-style). */
export function AuraBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="aura-orb aura-orb-1" />
      <div className="aura-orb aura-orb-2" />
      <div className="aura-orb aura-orb-3" />
      <div className="aura-orb aura-orb-4" />
      <div className="aura-orb aura-orb-5" />
    </div>
  );
}