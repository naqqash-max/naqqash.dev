export interface ProjectAction {
  label: string;
  href: string | null;
  note?: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: "DESKTOP / NETWORKING" | "MOBILE" | "WEB / LIVE" | "MOBILE + WEB";
  status: "LIVE" | "DESKTOP APP" | "MOBILE APP" | "MOBILE + WEB";
  subtitle: string;
  description: string;
  technologies: string[];
  image: string;
  github: string;
  live?: string | null;
  primaryAction: ProjectAction;
}

export const projects: Project[] = [
  {
    id: "01",
    number: "01",
    title: "NET VISION",
    category: "DESKTOP / NETWORKING",
    status: "DESKTOP APP",
    subtitle: "REAL-TIME NETWORK AUTOMATION & TELEMETRY ENGINE",
    description:
      "A self-contained Windows desktop application designed for network infrastructure monitoring. Built with custom ICMP raw socket ping engines, real-time packet loss analytics, automated device discovery, topology mapping, and SNMP telemetry.",
    technologies: ["PYTHON", "FASTAPI", "REACT", "TYPESCRIPT", "POSTGRESQL", "TAILWIND CSS"],
    image: "/projects/netvision.png",
    github: "https://github.com/naqqash-max/NetVision",
    primaryAction: {
      label: "DOWNLOAD APP",
      href: null,
      note: "WIN32 EXE RELEASE"
    }
  },
  {
    id: "02",
    number: "02",
    title: "AQUA PULSE",
    category: "MOBILE",
    status: "MOBILE APP",
    subtitle: "SMART WATER MANAGEMENT & FLUID TELEMETRY SYSTEM",
    description:
      "An intelligent water tracking and IoT sensor analytics mobile application. Delivers real-time fluid dynamic telemetry, tank volume monitoring, anomaly detection alerts, and predictive usage analytics for municipal and industrial water systems.",
    technologies: ["REACT NATIVE", "TYPESCRIPT", "NODE.JS", "FIREBASE", "IOT TELEMETRY"],
    image: "/projects/aquapulse.png",
    github: "https://github.com/naqqash-max/AquaPulse",
    primaryAction: {
      label: "MOBILE APP",
      href: null,
      note: "ANDROID / IOS BUILD"
    }
  },
  {
    id: "03",
    number: "03",
    title: "ECO WATCH",
    category: "WEB / LIVE",
    status: "LIVE",
    subtitle: "ENVIRONMENTAL AIR QUALITY & CARBON ANALYTICS PLATFORM",
    description:
      "A responsive web platform for real-time Air Quality Index (AQI) tracking, environmental metric visualization, and sustainability monitoring. Integrates live sensor feeds, interactive visualizers, and predictive pollution analytics.",
    technologies: ["NEXT.JS", "REACT", "TYPESCRIPT", "TAILWIND CSS", "VERCEL"],
    image: "/projects/ecowatch.png",
    github: "https://github.com/naqqash-max/Eco_watch",
    live: "https://eco-watch-new.vercel.app/",
    primaryAction: {
      label: "LIVE DEMO",
      href: "https://eco-watch-new.vercel.app/"
    }
  },
  {
    id: "04",
    number: "04",
    title: "DIGITAL MOHALLAH",
    category: "MOBILE + WEB",
    status: "MOBILE + WEB",
    subtitle: "COMMUNITY GOVERNANCE & LOCAL INFRASTRUCTURE SUITE",
    description:
      "A multi-platform community management suite featuring a web admin workbench and a mobile resident application. Standardizes community polling, verified announcements, local marketplace listings, and role-based access control.",
    technologies: ["REACT", "REACT NATIVE", "TYPESCRIPT", "FIREBASE", "FIRESTORE", "TAILWIND CSS"],
    image: "/projects/digital-mohallah.png",
    github: "https://github.com/naqqash-max/Digital-Muhallah",
    primaryAction: {
      label: "WEB APP",
      href: null,
      note: "HYBRID SUITE"
    }
  }
];
