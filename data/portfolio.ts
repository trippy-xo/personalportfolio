import type { Certification, Project, SkillGroup, SocialLink, TimelineItem } from "@/types/portfolio";

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/trippy-xo", icon: "Github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lawrence-brian-belik-393456382/", icon: "Linkedin" },
  { label: "Email", href: "mailto:lawrencebrianbelik@gmail.com", icon: "Mail" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Networking & Infrastructure",
    skills: ["Cisco", "Routing", "Switching", "VLANs", "OSPF", "NAT", "Subnetting", "TCP/IP","IP/MPLS", "SolarWinds"],
  },
  {
    title: "Systems Administration",
    skills: ["Windows Server 2016", "DNS", "DHCP", "Active Directory", "Domain Controllers"],
  },
  {
    title: "Frontend Development",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "JavaScript", "shadcn/ui"],
  },
  {
    title: "Backend Development",
    skills: ["Firebase", "Flask", "Node.js", "Python", "SQLite", "Firestore", "Google APIs"],
  },
  {
    title: "Tools/Platforms",
    skills: ["Git", "GitHub", "VS Code", "Packet Tracer", "Windows Server", "Vercel", "SolarWinds"],
  },
];

export const timeline: TimelineItem[] = [
  { title: "Advanced Professional Diploma in Server and Network Administration", organization: "Datec Learning Centres", period: "2023 - 2025", description: "Built a strong foundation in networking, Windows Server, cybersecurity, programming, and modern web development through hands-on labs and technical projects." },
  { title: "ICT Assistant (Part-time)", organization: "UPNG - Environmental Science & Geography", period: "2025 (Mar - Aug)", description: "Supported daily IT operations by providing technical assistance, managing digital resources, and helping implement a virtual library system." },
  { title: "Personal Projects", organization: "Independent", period: "2025 - Present", description: "Building scalable web applications and networking solutions using Next.js, React, Firebase, HTML, CSS, JavaScript, Python, and modern development practices." },
  { title: "Graduate Engineer - NOC (ICT/IP/TX)", organization: "Vodafone PNG - IP Transport,IT & ICT", period: "Present", description: "Supporting enterprise network operations through real-time infrastructure monitoring, alarm escalation, incident management, and service assurance. Monitoring IP/MPLS tunnels and high-capacity backbone links while coordinating with technical teams to maintain network availability and service continuity." },
];

export const projects: Project[] = [
  {
    title: "Disaster Alert Platform",
    description: "A rapid response web platform for community alerts, incident coordination, and reliable communication workflows.",
    technologies: ["Next.js", "Firebase", "Tailwind"],
    status: "In Development",
  },
  {
    title: "Portfolio Website",
    description: "A premium, SEO-ready portfolio experience built around modular design, performance, and accessibility.",
    technologies: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS",],
    status: "In Development",
    githubUrl: "https://github.com/trippy-xo/portfoliotemplate",
  },
  {
    title: "Network Monitoring Dashboard",
    description: "An internal monitoring interface for tracking health signals, network trends, and operational visibility.",
    technologies: ["React", "Node.js", "Firebase"],
    status: "In Development",
  },
  {
    title: "Packet Tracer Enterprise Network",
    description: "A scalable enterprise topology exercise showcasing routing, switching, and secure segmentation principles.",
    technologies: ["Cisco", "Packet Tracer", "Networking"],
    status: "Completed",
  },
  {
    title: "Cape Vogel Conservation Initiative",
    description: "Designed and developed a fully responsive conservation website featuring multiple pages, an interactive photo gallery, responsive navigation, SEO optimization, performance enhancements, and mobile-first design. Deployed online using GitHub Pages to establish a professional digital presence for the Cape Vogel Conservation Initiative.",
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages", "Responsive Design", "SEO Optimization", "Next.js", "Tailwind CSS"],
    status: "Live",
    githubUrl: "https://github.com/trippy-xo/cvci-test",
    liveUrl: "https://cvci-bice.vercel.app/",
  },
  {
    title: "PNGeo Loc8",
    description: "An interactive location-finding application for Papua New Guinea, enabling users to search places, explore locations on a map, and retrieve geographic coordinates.",
    technologies: ["Next.js", "Leaflet", "OpenStreetMap", "Nominatim", "Geolocation API"],
    status: "Live",
    liveUrl: "https://pngeo-loc8.vercel.app/",
  }
];

export const certifications: Certification[] = [
  {
    title: "Advanced Professional Diploma in Server and Network Administration",
    organization: "Datec Learning Centres",
    description: "A professional certification focused on server administration, networking fundamentals, and practical infrastructure support.",
    status: "Completed",
  },
  {
    title: "ICT for Climate Resilient Development",
    organization: "UN ESCAP-APCICT",
    description: "Explored how information and communication technologies support climate resilience, sustainable development, and disaster preparedness.",
    status: "Completed",
  },
  {
    title: "ICT for Disaster Risk Management",
    organization: "UN ESCAP-APCICT",
    description: "Learned the application of ICT solutions for disaster preparedness, emergency response, and risk management.",
    status: "Completed",
  },
];

export const githubStats = [
  { label: "Repositories", value: "2" },
  { label: "Contributions", value: "6" },
  { label: "Languages", value: "6" },
  { label: "Focus", value: "Infrastructure & Performance" },
];
