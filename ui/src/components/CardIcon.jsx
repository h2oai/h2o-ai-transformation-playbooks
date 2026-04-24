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
    // Banking
    case "cfo":
      return (
        <svg {...props}>
          <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
          <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
        </svg>
      );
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
    case "audit":
      return (
        <svg {...props}>
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="M9 14l2 2 4-4" />
        </svg>
      );
    case "insurance":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M12 8v4M12 16h.01" />
        </svg>
      );
    case "risk":
      return (
        <svg {...props}>
          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          <path d="M12 9v4M12 17h.01" />
        </svg>
      );
    case "treasury":
      return (
        <svg {...props}>
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
        </svg>
      );
    case "wealth":
      return (
        <svg {...props}>
          <path d="M2 20h20M5 20V8l7-4 7 4v12" />
          <path d="M9 20v-4h6v4M9 12h.01M15 12h.01" />
        </svg>
      );
    // Federal Government
    case "citizen":
      return (
        <svg {...props}>
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
        </svg>
      );
    case "defense":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
    case "publicsafety":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <circle cx="12" cy="10" r="3" />
          <path d="M12 13v3" />
        </svg>
      );
    // Federal Finance
    case "budget":
      return (
        <svg {...props}>
          <rect x="2" y="3" width="20" height="18" rx="2" />
          <path d="M2 9h20M2 15h20M8 3v18M14 3v18" />
        </svg>
      );
    case "accounting":
      return (
        <svg {...props}>
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <path d="M8 6h8M8 10h8M8 14h4" />
        </svg>
      );
    // Healthcare
    case "clinical":
      return (
        <svg {...props}>
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case "imaging":
      return (
        <svg {...props}>
          <rect x="2" y="2" width="20" height="20" rx="2" />
          <circle cx="12" cy="12" r="5" />
          <path d="M2 12h4M18 12h4M12 2v4M12 18v4" />
        </svg>
      );
    case "pharma":
      return (
        <svg {...props}>
          <path d="M10 2v7.527a2 2 0 01-.211.896L4.72 20.55a1.5 1.5 0 001.342 2.171h11.876a1.5 1.5 0 001.342-2.17l-5.07-10.128A2 2 0 0114 9.527V2" />
          <path d="M8.5 2h7M7 16.5h10" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4M12 16h.01" />
        </svg>
      );
  }
}
