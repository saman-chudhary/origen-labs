type Props = {
  format: "Capsules" | "Gummies" | "Bundle";
  className?: string;
};

/**
 * Distinct, hand-drawn-feeling SVG illustrations per product format.
 * Keeps the site free of stock photography while giving each product
 * a recognizable silhouette at a glance.
 */
export default function ProductIllustration({ format, className = "" }: Props) {
  if (format === "Capsules") {
    return (
      <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="rotate(-28 100 100)">
          <rect x="60" y="55" width="80" height="90" rx="40" fill="#0D1E19" stroke="#C9A24B" strokeWidth="1.5" />
          <path d="M60 95 h80" stroke="#C9A24B" strokeWidth="1.5" />
          <rect x="60" y="55" width="80" height="40" rx="40" fill="#C9A24B" fillOpacity="0.85" />
        </g>
        <g transform="rotate(18 100 100) translate(28 -18)">
          <rect x="60" y="55" width="72" height="80" rx="36" fill="#16302A" stroke="#C9A24B" strokeWidth="1.2" opacity="0.85" />
          <path d="M60 88 h72" stroke="#C9A24B" strokeWidth="1.2" opacity="0.85" />
          <rect x="60" y="55" width="72" height="33" rx="36" fill="#7C9885" fillOpacity="0.7" />
        </g>
        {[[46, 150], [150, 60], [158, 150], [40, 62]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.6" fill="#C9A24B" fillOpacity="0.6" />
        ))}
      </svg>
    );
  }

  if (format === "Gummies") {
    return (
      <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="rotate(-10 100 100)">
          <path
            d="M100 55c-8-14-30-14-38-2-8 11-4 24 6 30-9 7-11 21-2 30 10 10 26 9 34-2 8 11 24 12 34 2 9-9 7-23-2-30 10-6 14-19 6-30-8-12-30-12-38 2Z"
            fill="#16302A"
            stroke="#C9A24B"
            strokeWidth="1.5"
          />
          <path
            d="M100 55c-8-14-30-14-38-2-8 11-4 24 6 30"
            fill="none"
            stroke="#C9A24B"
            strokeWidth="1"
            opacity="0.5"
          />
        </g>
        <g transform="translate(-42 26) rotate(12 100 100) scale(0.72)" opacity="0.85">
          <path
            d="M100 55c-8-14-30-14-38-2-8 11-4 24 6 30-9 7-11 21-2 30 10 10 26 9 34-2 8 11 24 12 34 2 9-9 7-23-2-30 10-6 14-19 6-30-8-12-30-12-38 2Z"
            fill="#7C9885"
            stroke="#C9A24B"
            strokeWidth="1.5"
          />
        </g>
        {[[36, 46], [166, 150], [160, 44]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.6" fill="#C9A24B" fillOpacity="0.6" />
        ))}
      </svg>
    );
  }

  // Bundle — two vessels side by side
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(38 30)">
        <rect x="0" y="10" width="46" height="120" rx="10" fill="#16302A" stroke="#C9A24B" strokeWidth="1.5" />
        <rect x="14" y="0" width="18" height="14" rx="4" fill="#C9A24B" />
        <path d="M0 55 h46" stroke="#C9A24B" strokeWidth="1.2" />
        <rect x="0" y="10" width="46" height="45" rx="10" fill="#C9A24B" fillOpacity="0.8" />
      </g>
      <g transform="translate(104 46)">
        <rect x="0" y="6" width="58" height="100" rx="14" fill="#0D1E19" stroke="#C9A24B" strokeWidth="1.5" />
        <rect x="18" y="0" width="22" height="12" rx="4" fill="#C9A24B" />
        <path d="M0 46 h58" stroke="#C9A24B" strokeWidth="1.2" />
        <rect x="0" y="6" width="58" height="40" rx="14" fill="#7C9885" fillOpacity="0.75" />
      </g>
      <circle cx="24" cy="170" r="2.6" fill="#C9A24B" fillOpacity="0.6" />
      <circle cx="176" cy="30" r="2.6" fill="#C9A24B" fillOpacity="0.6" />
    </svg>
  );
}
