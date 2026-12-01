export interface ProjectAction {
  label: string;
  href: string | null;
  note?: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category:
    | "INFRASTRUCTURE / LAB"
    | "NETWORKING / LAB"
    | "DESKTOP / NETWORKING";
  status: "LAB PROJECT" | "DESKTOP APP";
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
    title: "ACTIVE DIRECTORY & GPO LAB",
    category: "INFRASTRUCTURE / LAB",
    status: "LAB PROJECT",
    subtitle: "PRACTICAL LAB // CENTRALIZED WINDOWS DOMAIN ADMINISTRATION",
    description:
      "Practical lab implementation of a Windows Server-based Active Directory environment with domain-joined Windows clients. Configured user and computer management, organizational units, and Group Policy settings for centralized administration.",
    technologies: ["WINDOWS SERVER 2019", "ACTIVE DIRECTORY", "GROUP POLICY", "DNS", "WINDOWS 10"],
    image: "",
    github: "https://github.com/naqqash-max",
    primaryAction: {
      label: "LAB IMPLEMENTATION",
      href: null,
      note: "WINDOWS SERVER 2019"
    }
  },
  {
    id: "02",
    number: "02",
    title: "DNS MONITORING & ADMIN",
    category: "NETWORKING / LAB",
    status: "LAB PROJECT",
    subtitle: "PRACTICAL LAB // WINDOWS DNS SERVER & QUERY DIAGNOSTICS",
    description:
      "Practical lab focused on Windows DNS Server configuration, DNS query monitoring, forwarding, and troubleshooting in a domain-based environment using DNS Manager, debug logging, and PowerShell.",
    technologies: ["WINDOWS SERVER", "DNS MANAGER", "DNS DEBUG LOGGING", "POWERSHELL", "NETWORKING"],
    image: "",
    github: "https://github.com/naqqash-max",
    primaryAction: {
      label: "LAB IMPLEMENTATION",
      href: null,
      note: "DNS & POWERSHELL"
    }
  },
  {
    id: "03",
    number: "03",
    title: "VIRTUAL IT INFRASTRUCTURE LAB",
    category: "INFRASTRUCTURE / LAB",
    status: "LAB PROJECT",
    subtitle: "PRACTICAL LAB // ISOLATED VIRTUALIZED DOMAIN & NETWORKING",
    description:
      "Built an isolated virtual IT infrastructure lab using Arch Linux and virt-manager, running Windows Server and Windows client virtual machines to practice domain services, networking, and system administration.",
    technologies: ["ARCH LINUX", "VIRT-MANAGER", "WINDOWS SERVER 2019", "WINDOWS 10", "ACTIVE DIRECTORY", "DNS"],
    image: "",
    github: "https://github.com/naqqash-max",
    primaryAction: {
      label: "LAB ENVIRONMENT",
      href: null,
      note: "ARCH LINUX + KVM"
    }
  },
  {
    id: "04",
    number: "04",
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
  }
];
