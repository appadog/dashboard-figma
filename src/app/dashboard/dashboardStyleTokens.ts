export type DashboardTheme =
  | "light"
  | "dark"
  | "vivid"
  | "monaco"
  | "minimal"
  | "ocean"
  | "cyberpunk"
  | "neon"
  | "pastel"
  | "midnight"
  | "arctic"
  | "synthwave"
  | "galaxy"
  | "tropical"
  | "matrix"
  | "sunset"
  | "sakura"
  | "professional"
  | "lavender"
  | "warmth"
  | "modern";

export interface DashboardStyleTokens {
  name: string;
  displayName: string;
  background: {
    primary: string;
    secondary: string;
    card: string;
    hover: string;
  };
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
  };
  border: {
    default: string;
    light: string;
  };
  accent: string;
  chart: {
    primary: string;
    secondary: string;
    tertiary: string;
    gradient1: [string, string];
    gradient2: [string, string];
    gradient3: [string, string];
  };
  status: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  widget: {
    shadow: string;
  };
}

export const dashboardThemes: Record<DashboardTheme, DashboardStyleTokens> = {
  light: {
    name: "light",
    displayName: "Light",
    background: {
      primary: "#f9fafb",
      secondary: "#ffffff",
      card: "#ffffff",
      hover: "#f4f5f6",
    },
    text: {
      primary: "#1e2124",
      secondary: "#8a949e",
      tertiary: "#b0b8c1",
    },
    border: {
      default: "rgba(0, 0, 0, 0.08)",
      light: "rgba(0, 0, 0, 0.05)",
    },
    accent: "#009178",
    chart: {
      primary: "#009178",
      secondary: "#3b82f6",
      tertiary: "#f59e0b",
      gradient1: ["#009178", "#00917880"],
      gradient2: ["#3b82f6", "#3b82f680"],
      gradient3: ["#f59e0b", "#f59e0b80"],
    },
    status: {
      success: "#22c55e",
      warning: "#f59e0b",
      error: "#ef4444",
      info: "#3b82f6",
    },
    widget: {
      shadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    },
  },
  dark: {
    name: "dark",
    displayName: "Dark",
    background: {
      primary: "#0f1117",
      secondary: "#1a1d29",
      card: "#1e2230",
      hover: "#252938",
    },
    text: {
      primary: "#e5e7eb",
      secondary: "#9ca3af",
      tertiary: "#6b7280",
    },
    border: {
      default: "rgba(255, 255, 255, 0.1)",
      light: "rgba(255, 255, 255, 0.05)",
    },
    accent: "#10b981",
    chart: {
      primary: "#10b981",
      secondary: "#60a5fa",
      tertiary: "#fbbf24",
      gradient1: ["#10b981", "#10b98180"],
      gradient2: ["#60a5fa", "#60a5fa80"],
      gradient3: ["#fbbf24", "#fbbf2480"],
    },
    status: {
      success: "#10b981",
      warning: "#fbbf24",
      error: "#f87171",
      info: "#60a5fa",
    },
    widget: {
      shadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
    },
  },
  vivid: {
    name: "vivid",
    displayName: "Vivid",
    background: {
      primary: "#fef3f2",
      secondary: "#ffffff",
      card: "#ffffff",
      hover: "#fef0ee",
    },
    text: {
      primary: "#1a1a2e",
      secondary: "#6b5b95",
      tertiary: "#9d8cab",
    },
    border: {
      default: "rgba(107, 91, 149, 0.15)",
      light: "rgba(107, 91, 149, 0.08)",
    },
    accent: "#e94560",
    chart: {
      primary: "#e94560",
      secondary: "#0f3460",
      tertiary: "#16213e",
      gradient1: ["#e94560", "#e9456080"],
      gradient2: ["#0f3460", "#0f346080"],
      gradient3: ["#16213e", "#16213e80"],
    },
    status: {
      success: "#06d6a0",
      warning: "#ffd23f",
      error: "#ef476f",
      info: "#118ab2",
    },
    widget: {
      shadow: "0 4px 16px rgba(233, 69, 96, 0.15)",
    },
  },
  monaco: {
    name: "monaco",
    displayName: "Monaco",
    background: {
      primary: "#1e1e1e",
      secondary: "#252526",
      card: "#2d2d30",
      hover: "#37373d",
    },
    text: {
      primary: "#d4d4d4",
      secondary: "#858585",
      tertiary: "#6a6a6a",
    },
    border: {
      default: "rgba(255, 255, 255, 0.12)",
      light: "rgba(255, 255, 255, 0.06)",
    },
    accent: "#007acc",
    chart: {
      primary: "#4fc3f7",
      secondary: "#ce93d8",
      tertiary: "#ffb74d",
      gradient1: ["#4fc3f7", "#4fc3f780"],
      gradient2: ["#ce93d8", "#ce93d880"],
      gradient3: ["#ffb74d", "#ffb74d80"],
    },
    status: {
      success: "#89d185",
      warning: "#e5c07b",
      error: "#f48771",
      info: "#61afef",
    },
    widget: {
      shadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
    },
  },
  minimal: {
    name: "minimal",
    displayName: "Minimal",
    background: {
      primary: "#fafafa",
      secondary: "#ffffff",
      card: "#ffffff",
      hover: "#f5f5f5",
    },
    text: {
      primary: "#212121",
      secondary: "#757575",
      tertiary: "#9e9e9e",
    },
    border: {
      default: "#e0e0e0",
      light: "#eeeeee",
    },
    accent: "#424242",
    chart: {
      primary: "#616161",
      secondary: "#9e9e9e",
      tertiary: "#bdbdbd",
      gradient1: ["#616161", "#61616180"],
      gradient2: ["#9e9e9e", "#9e9e9e80"],
      gradient3: ["#bdbdbd", "#bdbdbd80"],
    },
    status: {
      success: "#66bb6a",
      warning: "#ffa726",
      error: "#ef5350",
      info: "#42a5f5",
    },
    widget: {
      shadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
    },
  },
  ocean: {
    name: "ocean",
    displayName: "Ocean",
    background: {
      primary: "#e0f2f7",
      secondary: "#ffffff",
      card: "#ffffff",
      hover: "#f1f8fa",
    },
    text: {
      primary: "#01579b",
      secondary: "#0277bd",
      tertiary: "#4fc3f7",
    },
    border: {
      default: "rgba(1, 87, 155, 0.15)",
      light: "rgba(1, 87, 155, 0.08)",
    },
    accent: "#0288d1",
    chart: {
      primary: "#0288d1",
      secondary: "#29b6f6",
      tertiary: "#4dd0e1",
      gradient1: ["#0288d1", "#0288d180"],
      gradient2: ["#29b6f6", "#29b6f680"],
      gradient3: ["#4dd0e1", "#4dd0e180"],
    },
    status: {
      success: "#26c6da",
      warning: "#ffa726",
      error: "#ef5350",
      info: "#42a5f5",
    },
    widget: {
      shadow: "0 2px 8px rgba(2, 136, 209, 0.15)",
    },
  },
  cyberpunk: {
    name: "cyberpunk",
    displayName: "Cyberpunk",
    background: {
      primary: "#0a0e27",
      secondary: "#151a36",
      card: "#1a1f3a",
      hover: "#1f2542",
    },
    text: {
      primary: "#00fff9",
      secondary: "#b026ff",
      tertiary: "#7c3aed",
    },
    border: {
      default: "rgba(0, 255, 249, 0.2)",
      light: "rgba(0, 255, 249, 0.1)",
    },
    accent: "#ff2e97",
    chart: {
      primary: "#ff2e97",
      secondary: "#b026ff",
      tertiary: "#00fff9",
      gradient1: ["#ff2e97", "#ff2e9780"],
      gradient2: ["#b026ff", "#b026ff80"],
      gradient3: ["#00fff9", "#00fff980"],
    },
    status: {
      success: "#00ff88",
      warning: "#ffb800",
      error: "#ff0055",
      info: "#00d9ff",
    },
    widget: {
      shadow: "0 4px 20px rgba(255, 46, 151, 0.3)",
    },
  },
  neon: {
    name: "neon",
    displayName: "Neon",
    background: {
      primary: "#0d0d0d",
      secondary: "#1a1a1a",
      card: "#1f1f1f",
      hover: "#262626",
    },
    text: {
      primary: "#00ff41",
      secondary: "#ff00ff",
      tertiary: "#00d4ff",
    },
    border: {
      default: "rgba(0, 255, 65, 0.3)",
      light: "rgba(0, 255, 65, 0.15)",
    },
    accent: "#00ff41",
    chart: {
      primary: "#00ff41",
      secondary: "#ff00ff",
      tertiary: "#00d4ff",
      gradient1: ["#00ff41", "#00ff4180"],
      gradient2: ["#ff00ff", "#ff00ff80"],
      gradient3: ["#00d4ff", "#00d4ff80"],
    },
    status: {
      success: "#00ff41",
      warning: "#ffea00",
      error: "#ff073a",
      info: "#00d4ff",
    },
    widget: {
      shadow: "0 0 20px rgba(0, 255, 65, 0.4)",
    },
  },
  pastel: {
    name: "pastel",
    displayName: "Pastel",
    background: {
      primary: "#fef6fb",
      secondary: "#ffffff",
      card: "#ffffff",
      hover: "#fcf0f8",
    },
    text: {
      primary: "#5a4a6a",
      secondary: "#9d8cab",
      tertiary: "#c9b8d4",
    },
    border: {
      default: "rgba(157, 140, 171, 0.2)",
      light: "rgba(157, 140, 171, 0.1)",
    },
    accent: "#d4a5d4",
    chart: {
      primary: "#d4a5d4",
      secondary: "#a8d8ea",
      tertiary: "#ffcfd2",
      gradient1: ["#d4a5d4", "#d4a5d480"],
      gradient2: ["#a8d8ea", "#a8d8ea80"],
      gradient3: ["#ffcfd2", "#ffcfd280"],
    },
    status: {
      success: "#a8e6cf",
      warning: "#ffd3b6",
      error: "#ffaaa5",
      info: "#a8d8ea",
    },
    widget: {
      shadow: "0 2px 12px rgba(212, 165, 212, 0.15)",
    },
  },
  midnight: {
    name: "midnight",
    displayName: "Midnight",
    background: {
      primary: "#0c1445",
      secondary: "#121b52",
      card: "#162058",
      hover: "#1a2561",
    },
    text: {
      primary: "#cfd8ff",
      secondary: "#8b9bcf",
      tertiary: "#6272a4",
    },
    border: {
      default: "rgba(139, 155, 207, 0.2)",
      light: "rgba(139, 155, 207, 0.1)",
    },
    accent: "#5e72e4",
    chart: {
      primary: "#5e72e4",
      secondary: "#825ee4",
      tertiary: "#11cdef",
      gradient1: ["#5e72e4", "#5e72e480"],
      gradient2: ["#825ee4", "#825ee480"],
      gradient3: ["#11cdef", "#11cdef80"],
    },
    status: {
      success: "#2dce89",
      warning: "#fb6340",
      error: "#f5365c",
      info: "#11cdef",
    },
    widget: {
      shadow: "0 4px 16px rgba(94, 114, 228, 0.3)",
    },
  },
  arctic: {
    name: "arctic",
    displayName: "Arctic",
    background: {
      primary: "#f0f9ff",
      secondary: "#ffffff",
      card: "#ffffff",
      hover: "#e0f2fe",
    },
    text: {
      primary: "#082f49",
      secondary: "#0c4a6e",
      tertiary: "#075985",
    },
    border: {
      default: "rgba(8, 47, 73, 0.12)",
      light: "rgba(8, 47, 73, 0.06)",
    },
    accent: "#0ea5e9",
    chart: {
      primary: "#0ea5e9",
      secondary: "#38bdf8",
      tertiary: "#7dd3fc",
      gradient1: ["#0ea5e9", "#0ea5e980"],
      gradient2: ["#38bdf8", "#38bdf880"],
      gradient3: ["#7dd3fc", "#7dd3fc80"],
    },
    status: {
      success: "#14b8a6",
      warning: "#f59e0b",
      error: "#ef4444",
      info: "#0ea5e9",
    },
    widget: {
      shadow: "0 2px 8px rgba(14, 165, 233, 0.12)",
    },
  },
  synthwave: {
    name: "synthwave",
    displayName: "Synthwave",
    background: {
      primary: "#1a0b2e",
      secondary: "#261447",
      card: "#2d1b69",
      hover: "#3d2380",
    },
    text: {
      primary: "#ff6ec7",
      secondary: "#bd93f9",
      tertiary: "#8be9fd",
    },
    border: {
      default: "rgba(255, 110, 199, 0.3)",
      light: "rgba(255, 110, 199, 0.15)",
    },
    accent: "#ff6ec7",
    chart: {
      primary: "#ff6ec7",
      secondary: "#bd93f9",
      tertiary: "#8be9fd",
      gradient1: ["#ff6ec7", "#ff6ec780"],
      gradient2: ["#bd93f9", "#bd93f980"],
      gradient3: ["#8be9fd", "#8be9fd80"],
    },
    status: {
      success: "#50fa7b",
      warning: "#ffb86c",
      error: "#ff5555",
      info: "#8be9fd",
    },
    widget: {
      shadow: "0 4px 24px rgba(255, 110, 199, 0.4), 0 0 40px rgba(189, 147, 249, 0.2)",
    },
  },
  galaxy: {
    name: "galaxy",
    displayName: "Galaxy",
    background: {
      primary: "#0f0529",
      secondary: "#1a0b3d",
      card: "#241454",
      hover: "#2e1a6b",
    },
    text: {
      primary: "#e0b0ff",
      secondary: "#c77dff",
      tertiary: "#9d4edd",
    },
    border: {
      default: "rgba(224, 176, 255, 0.25)",
      light: "rgba(224, 176, 255, 0.12)",
    },
    accent: "#c77dff",
    chart: {
      primary: "#c77dff",
      secondary: "#e0aaff",
      tertiary: "#7b2cbf",
      gradient1: ["#c77dff", "#c77dff80"],
      gradient2: ["#e0aaff", "#e0aaff80"],
      gradient3: ["#7b2cbf", "#7b2cbf80"],
    },
    status: {
      success: "#06ffa5",
      warning: "#ffd60a",
      error: "#ff006e",
      info: "#00d9ff",
    },
    widget: {
      shadow: "0 4px 30px rgba(199, 125, 255, 0.5), 0 0 60px rgba(123, 44, 191, 0.3)",
    },
  },
  tropical: {
    name: "tropical",
    displayName: "Tropical",
    background: {
      primary: "#fff9f0",
      secondary: "#ffffff",
      card: "#ffffff",
      hover: "#fff4e6",
    },
    text: {
      primary: "#0a5f59",
      secondary: "#0d9488",
      tertiary: "#14b8a6",
    },
    border: {
      default: "rgba(20, 184, 166, 0.2)",
      light: "rgba(20, 184, 166, 0.1)",
    },
    accent: "#14b8a6",
    chart: {
      primary: "#14b8a6",
      secondary: "#f472b6",
      tertiary: "#fbbf24",
      gradient1: ["#14b8a6", "#14b8a680"],
      gradient2: ["#f472b6", "#f472b680"],
      gradient3: ["#fbbf24", "#fbbf2480"],
    },
    status: {
      success: "#10b981",
      warning: "#fb923c",
      error: "#f43f5e",
      info: "#06b6d4",
    },
    widget: {
      shadow: "0 4px 20px rgba(20, 184, 166, 0.25), 0 2px 10px rgba(244, 114, 182, 0.15)",
    },
  },
  matrix: {
    name: "matrix",
    displayName: "Matrix",
    background: {
      primary: "#000000",
      secondary: "#0a0a0a",
      card: "#0d0d0d",
      hover: "#1a1a1a",
    },
    text: {
      primary: "#00ff41",
      secondary: "#00cc33",
      tertiary: "#009929",
    },
    border: {
      default: "rgba(0, 255, 65, 0.3)",
      light: "rgba(0, 255, 65, 0.15)",
    },
    accent: "#00ff41",
    chart: {
      primary: "#00ff41",
      secondary: "#00ff88",
      tertiary: "#00ffcc",
      gradient1: ["#00ff41", "#00ff4180"],
      gradient2: ["#00ff88", "#00ff8880"],
      gradient3: ["#00ffcc", "#00ffcc80"],
    },
    status: {
      success: "#00ff41",
      warning: "#ffff00",
      error: "#ff0000",
      info: "#00ffff",
    },
    widget: {
      shadow: "0 0 30px rgba(0, 255, 65, 0.5), 0 4px 20px rgba(0, 255, 65, 0.3)",
    },
  },
  sunset: {
    name: "sunset",
    displayName: "Sunset",
    background: {
      primary: "#1a0a0f",
      secondary: "#2d1520",
      card: "#3d1f2e",
      hover: "#4d2838",
    },
    text: {
      primary: "#ffccd5",
      secondary: "#ff9eb7",
      tertiary: "#ff6b9d",
    },
    border: {
      default: "rgba(255, 204, 213, 0.25)",
      light: "rgba(255, 204, 213, 0.12)",
    },
    accent: "#ff6b9d",
    chart: {
      primary: "#ff6b9d",
      secondary: "#ff9a56",
      tertiary: "#ffd93d",
      gradient1: ["#ff6b9d", "#ff6b9d80"],
      gradient2: ["#ff9a56", "#ff9a5680"],
      gradient3: ["#ffd93d", "#ffd93d80"],
    },
    status: {
      success: "#06ffa5",
      warning: "#ffb700",
      error: "#ff0055",
      info: "#00d9ff",
    },
    widget: {
      shadow: "0 4px 30px rgba(255, 107, 157, 0.4), 0 0 50px rgba(255, 154, 86, 0.3)",
    },
  },
  sakura: {
    name: "sakura",
    displayName: "Sakura",
    background: {
      primary: "#fff5f7",
      secondary: "#ffffff",
      card: "#ffffff",
      hover: "#ffebf0",
    },
    text: {
      primary: "#880e4f",
      secondary: "#c2185b",
      tertiary: "#e91e63",
    },
    border: {
      default: "rgba(233, 30, 99, 0.15)",
      light: "rgba(233, 30, 99, 0.08)",
    },
    accent: "#e91e63",
    chart: {
      primary: "#e91e63",
      secondary: "#f48fb1",
      tertiary: "#ce93d8",
      gradient1: ["#e91e63", "#e91e6380"],
      gradient2: ["#f48fb1", "#f48fb180"],
      gradient3: ["#ce93d8", "#ce93d880"],
    },
    status: {
      success: "#66bb6a",
      warning: "#ffb74d",
      error: "#e91e63",
      info: "#ab47bc",
    },
    widget: {
      shadow: "0 4px 20px rgba(233, 30, 99, 0.2), 0 2px 12px rgba(244, 143, 177, 0.15)",
    },
  },
  professional: {
    name: "professional",
    displayName: "Professional",
    background: {
      primary: "#e8eaed",
      secondary: "#f5f6f7",
      card: "#ffffff",
      hover: "#f0f1f3",
    },
    text: {
      primary: "#1f2937",
      secondary: "#4b5563",
      tertiary: "#6b7280",
    },
    border: {
      default: "rgba(31, 41, 55, 0.1)",
      light: "rgba(31, 41, 55, 0.05)",
    },
    accent: "#14b8a6",
    chart: {
      primary: "#14b8a6",
      secondary: "#0d9488",
      tertiary: "#06b6d4",
      gradient1: ["#14b8a6", "#14b8a680"],
      gradient2: ["#0d9488", "#0d948880"],
      gradient3: ["#06b6d4", "#06b6d480"],
    },
    status: {
      success: "#10b981",
      warning: "#f59e0b",
      error: "#ef4444",
      info: "#3b82f6",
    },
    widget: {
      shadow: "0 2px 8px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.06)",
    },
  },
  lavender: {
    name: "lavender",
    displayName: "Lavender Dream",
    background: {
      primary: "#f3f0ff",
      secondary: "#faf8ff",
      card: "#ffffff",
      hover: "#ede9fe",
    },
    text: {
      primary: "#5b21b6",
      secondary: "#7c3aed",
      tertiary: "#a78bfa",
    },
    border: {
      default: "rgba(139, 92, 246, 0.15)",
      light: "rgba(139, 92, 246, 0.08)",
    },
    accent: "#8b5cf6",
    chart: {
      primary: "#8b5cf6",
      secondary: "#a78bfa",
      tertiary: "#ec4899",
      gradient1: ["#8b5cf6", "#8b5cf680"],
      gradient2: ["#a78bfa", "#a78bfa80"],
      gradient3: ["#ec4899", "#ec489980"],
    },
    status: {
      success: "#10b981",
      warning: "#f59e0b",
      error: "#f43f5e",
      info: "#8b5cf6",
    },
    widget: {
      shadow: "0 4px 16px rgba(139, 92, 246, 0.12), 0 2px 8px rgba(139, 92, 246, 0.08)",
    },
  },
  warmth: {
    name: "warmth",
    displayName: "Warm Sunset",
    background: {
      primary: "#fef7f0",
      secondary: "#fffbf7",
      card: "#ffffff",
      hover: "#fef3ea",
    },
    text: {
      primary: "#1e3a5f",
      secondary: "#2c5282",
      tertiary: "#4a7ba7",
    },
    border: {
      default: "rgba(30, 58, 95, 0.12)",
      light: "rgba(30, 58, 95, 0.06)",
    },
    accent: "#ff8c42",
    chart: {
      primary: "#ff8c42",
      secondary: "#4ecdc4",
      tertiary: "#ffc857",
      gradient1: ["#ff8c42", "#ff8c4280"],
      gradient2: ["#4ecdc4", "#4ecdc480"],
      gradient3: ["#ffc857", "#ffc85780"],
    },
    status: {
      success: "#4ecdc4",
      warning: "#ffc857",
      error: "#f25f5c",
      info: "#4a7ba7",
    },
    widget: {
      shadow: "0 4px 20px rgba(255, 140, 66, 0.15), 0 2px 10px rgba(78, 205, 196, 0.1)",
    },
  },
  modern: {
    name: "modern",
    displayName: "Modern Workspace",
    background: {
      primary: "#f8f9fa",
      secondary: "#ffffff",
      card: "#ffffff",
      hover: "#f1f3f5",
    },
    text: {
      primary: "#212529",
      secondary: "#495057",
      tertiary: "#6c757d",
    },
    border: {
      default: "rgba(33, 37, 41, 0.1)",
      light: "rgba(33, 37, 41, 0.05)",
    },
    accent: "#6366f1",
    chart: {
      primary: "#6366f1",
      secondary: "#8b5cf6",
      tertiary: "#fbbf24",
      gradient1: ["#6366f1", "#6366f180"],
      gradient2: ["#8b5cf6", "#8b5cf680"],
      gradient3: ["#fbbf24", "#fbbf2480"],
    },
    status: {
      success: "#10b981",
      warning: "#fbbf24",
      error: "#ef4444",
      info: "#3b82f6",
    },
    widget: {
      shadow: "0 2px 8px rgba(99, 102, 241, 0.1), 0 1px 4px rgba(99, 102, 241, 0.06)",
    },
  },
};

export const getDashboardTheme = (
  theme: DashboardTheme
): DashboardStyleTokens => {
  return dashboardThemes[theme];
};
