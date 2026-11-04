/** Near-black canvas with a restrained red light behind the particle portrait. */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient-atmosphere absolute inset-0" />
      <div className="bg-grid absolute inset-0" />
      <div className="noise absolute inset-0" />
    </div>
  );
}
