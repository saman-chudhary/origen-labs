type CellMotifProps = {
  className?: string;
  animated?: boolean;
};

/**
 * The recurring signature visual for Origen Labs: concentric rings that
 * represent mitochondrial / cellular renewal. Pure SVG, no image assets.
 */
export default function CellMotif({ className = "", animated = false }: CellMotifProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="190" stroke="#C9A24B" strokeOpacity="0.18" strokeWidth="1" />
      <circle
        cx="200"
        cy="200"
        r="150"
        stroke="#C9A24B"
        strokeOpacity="0.28"
        strokeWidth="1"
        className={animated ? "origin-center animate-pulseRing" : ""}
      />
      <circle cx="200" cy="200" r="108" stroke="#C9A24B" strokeOpacity="0.4" strokeWidth="1" />
      <circle
        cx="200"
        cy="200"
        r="66"
        stroke="#C9A24B"
        strokeOpacity="0.6"
        strokeWidth="1.5"
        className={animated ? "origin-center animate-pulseRing" : ""}
        style={{ animationDelay: "1.2s" }}
      />
      <circle cx="200" cy="200" r="28" fill="#C9A24B" fillOpacity="0.85" />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x = 200 + 108 * Math.cos(rad);
        const y = 200 + 108 * Math.sin(rad);
        return <circle key={deg} cx={x} cy={y} r="4.5" fill="#C9A24B" fillOpacity="0.7" />;
      })}
    </svg>
  );
}
