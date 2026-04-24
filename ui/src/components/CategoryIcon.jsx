export default function CategoryIcon({ name, color }) {
  const props = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (name) {
    case "banking":
      return (
        <svg {...props}>
          <path d="M3 21h18M5 21V7l7-4 7 4v14" />
          <path d="M9 21v-4h6v4M9 12h.01M15 12h.01" />
        </svg>
      );
    case "government":
      return (
        <svg {...props}>
          <path d="M12 2L2 7h20L12 2zM4 7v10M20 7v10M8 7v10M16 7v10M12 7v10M2 17h20M3 21h18" />
        </svg>
      );
    case "fedfin":
      return (
        <svg {...props}>
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
        </svg>
      );
    case "healthcare":
      return (
        <svg {...props}>
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    default:
      return null;
  }
}
