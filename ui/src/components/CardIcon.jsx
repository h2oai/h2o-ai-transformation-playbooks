export default function CardIcon({ name, color }) {
  const props = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (name) {
    case "retail":
      return (
        <svg {...props}>
          <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9h.01M9 13h.01M9 17h.01" />
        </svg>
      );
    case "business":
      return (
        <svg {...props}>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2M12 11v4M8 11h8" />
        </svg>
      );
    case "institutional":
      return (
        <svg {...props}>
          <path d="M12 2L2 7h20L12 2zM4 7v10M20 7v10M8 7v10M16 7v10M12 7v10M2 17h20M3 21h18" />
        </svg>
      );
    case "cyber":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "fincrime":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
        </svg>
      );
    default:
      return null;
  }
}
