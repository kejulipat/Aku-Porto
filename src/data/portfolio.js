export const portfolioData = {
  name: "Yakobus Dimas Setiawan",
  initials: "YDS",
  avatar: "/avatar.webp",
  avatarDark: "/avatar-dark.webp",
  handle: "kejulipat",
  githubUsername: "kejulipat",
  background: {
    enabled: true,
    src: "/bg-backdrop.webp",
    darkSrc: "/bg-backdrop.webp",
    lightSrc: "/bg-backdrop-light.webp",
    opacity: 0.65,
    lightOpacity: 0.9,
    blur: false,
  },
  heroRunner: {
    enabled: true,
    speed: 220, // Kecepatan lari & rintangan (px/detik)
    obstacleGap: 300, // Jarak rata-rata antar kaktus (px)
    jumpHeight: 54, // Tinggi lompatan T-Rex (px)
    showClouds: true, // Tampilkan awan pixel melayang
  },
  music: {
    enabled: true,
    title: "Doomsday",
    artist: "MF DOOM",
    src: "/audio/doomsday.mp3",
    volume: 0.25,
  },
  role: "Information Systems Student at UNNES · Illustrator & Graphic Designer · Game Enthusiast",
  tagline:
    "Bridging technology, data, and visual storytelling—crafting digital experiences that are both functional and visually compelling.",
  availability: {
    available: true,
    label: "Open to opportunities",
  },
  location: "Semarang, Jawa Tengah, Indonesia",
  email: "yakobusdimastwn@gmail.com",
  bio: [
    "I am an Information Systems student at Universitas Negeri Semarang with a deep passion for the intersection of technology, data, and visual storytelling.",
    "As both a Game Enthusiast and an Illustrator, I thrive on creating digital experiences that are not only functional but also visually compelling—from web applications and Web GIS tools to graphic and media work.",
    "Active in campus media and creative organizations at UNNES, combining technical execution with photography, videography, and editorial design.",
  ],
  highlights: [
    {
      label: "Focus",
      value: "Web, GIS & Visuals",
      detail: "Next.js web apps, illustration, and graphic design",
    },
    {
      label: "Creative Media",
      value: "Photo, Video & Edit",
      detail: "Visual storytelling, cinematography, and media production",
    },
    {
      label: "Education",
      value: "Sistem Informasi",
      detail: "Universitas Negeri Semarang (Aug 2024 — 2028)",
    },
  ],
  socials: [
    {
      label: "GitHub",
      handle: "@kejulipat",
      href: "https://github.com/kejulipat",
      icon: "github",
    },
    {
      label: "Email",
      handle: "yakobusdimastwn@gmail.com",
      href: "mailto:yakobusdimastwn@gmail.com",
      icon: "mail",
    },
    {
      label: "LinkedIn",
      handle: "in/yakobus-dimas-setiawan",
      href: "https://www.linkedin.com/in/yakobus-dimas-setiawan",
      icon: "linkedin",
    },
    {
      label: "X",
      handle: "@kejulipat",
      href: "https://x.com/kejulipat",
      icon: "x",
    },
  ],
  projects: [
    {
      title: "HotMap",
      year: "2026",
      category: "Web GIS",
      role: "Full-Stack & Spatial UI",
      image: "/projects/hotmap-1.webp",
      images: [
        { src: "/projects/hotmap-1.webp", caption: "Interactive Karhutla Map" },
        { src: "/projects/hotmap-2.webp", caption: "Hero & Quick Filter" },
        { src: "/projects/hotmap-3.webp", caption: "GIS Incident Dashboard" },
        { src: "/projects/hotmap-4.webp", caption: "Forest Fire Field Visual" },
      ],
      featured: true,
      description:
        "Operational Web GIS platform for reporting, spatial mapping, and monitoring forest and land fire (karhutla) response across Indonesia with real-time interactive layers.",
      tags: ["Next.js", "JavaScript", "Web GIS", "Tailwind CSS"],
      liveUrl: "https://petahotpsotindonesia.vercel.app/",
      repoUrl: "https://github.com/kejulipat/HotMap",
    },
    {
      title: "Ruang Gemilang Karya",
      year: "2026",
      category: "Company Profile",
      role: "Frontend & Brand System",
      image: "/projects/rgk-1.webp",
      images: [
        { src: "/projects/rgk-1.webp", caption: "Hero & Studio Preview" },
        { src: "/projects/rgk-2.webp", caption: "Service Catalog" },
        { src: "/projects/rgk-3.webp", caption: "Client Portfolio Grid" },
        { src: "/projects/rgk-4.webp", caption: "OpenGraph Brand Card" },
      ],
      featured: true,
      description:
        "Official corporate web presence for PT Ruang Gemilang Kreatif engineered with Next.js App Router, clear editorial hierarchy, and responsive Tailwind CSS layouts.",
      tags: ["Next.js", "App Router", "Tailwind CSS", "JavaScript"],
      liveUrl: "https://ruang2k.vercel.app/",
      repoUrl: "https://github.com/kejulipat/Ruang-Gemilang-Karya",
    },
    {
      title: "SMAN 3 Kota Serang",
      year: "2025",
      category: "Web Portal",
      role: "UI Architecture & Frontend",
      image: "/projects/sman3-1.webp",
      images: [
        { src: "/projects/sman3-1.webp", caption: "Campus Hero Gate" },
      ],
      featured: true,
      description:
        "Modern school profile web application built with Next.js and React, featuring structured information architecture, fast page transitions, and mobile-first navigation.",
      tags: ["Next.js", "React", "Tailwind CSS"],
      liveUrl: "https://sman3kotaserang.vercel.app",
      repoUrl: "https://github.com/kejulipat/Bljr-Nextjs",
    },
  ],
  experience: [
    {
      period: "Mar 2026 — Dec 2026",
      role: "Ahli Staff Media Komunikasi dan Informasi",
      organization: "UKM RIPTEK UNNES",
      location: "Semarang, Jawa Tengah, Indonesia",
      type: "Organization",
      summary:
        "Serving as Media, Communication, and Information staff at UKM RIPTEK UNNES, producing visual communication assets and digital media coverage.",
      highlights: [
        "Designed visual communication materials and publication assets for organization programs.",
        "Managed digital information delivery and visual storytelling across campus media channels.",
        "Collaborated with cross-division teams to document research and technology initiatives.",
      ],
      photos: [
        { label: "Photo 01 · Publication", src: null },
        { label: "Photo 02 · Media Coverage", src: null },
        { label: "Photo 03 · Team Activity", src: null },
      ],
      skills: ["Graphic Design", "Visual Storytelling", "Media & Info"],
    },
    {
      period: "Mar 2026 — Dec 2026",
      role: "Ahli Staff Divisi Fotografi & Sinematografi",
      organization: "SCREENSHOT ILKOM UNNES",
      location: "Semarang, Jawa Tengah, Indonesia",
      type: "Organization",
      summary:
        "Contributing to photography, cinematography, and post-production editing for Computer Science student media documentation at UNNES.",
      highlights: [
        "Captured event photography and video footage for Computer Science student activities.",
        "Handled post-production photo & video editing to maintain cohesive visual quality.",
        "Supported creative framing and visual documentation with the cinematography division.",
      ],
      photos: [
        { label: "Photo 01 · Photography", src: null },
        { label: "Photo 02 · Cinematography", src: null },
        { label: "Photo 03 · Post-Production", src: null },
      ],
      skills: ["Photography", "Videography", "Editing"],
    },
    {
      period: "Jun 2025 — Sep 2025",
      role: "Kepanitiaan Interface 2025",
      organization: "Himpunan Mahasiswa Ilmu Komputer FMIPA UNNES",
      location: "Semarang, Jawa Tengah, Indonesia",
      type: "Committee",
      summary:
        "Actively supported field operations for \"Interface 2025\", the Computer Science UNNES freshmen welcoming event themed \"System Ready: Run As One\"—ensuring smooth event flow and participant comfort through precise technical execution.",
      highlights: [
        "Coordinated on-site field operations throughout the \"System Ready: Run As One\" orientation.",
        "Maintained smooth schedule transitions and technical readiness across event sessions.",
        "Supported freshmen participant comfort and rapid troubleshooting on the ground.",
      ],
      photos: [
        { label: "Photo 01 · Field Ops", src: null },
        { label: "Photo 02 · Interface 2025", src: null },
        { label: "Photo 03 · Committee", src: null },
      ],
      skills: ["Field Operations", "Technical Execution", "Team Coordination"],
    },
    {
      period: "Aug 2024 — 2028",
      role: "Information Systems (Sistem Informasi)",
      organization: "Universitas Negeri Semarang (UNNES)",
      location: "Semarang, Jawa Tengah, Indonesia",
      type: "Education",
      summary:
        "Undergraduate studies in Information Systems focusing on software engineering, data systems, web development, and visual interaction. Certified in \"Memulai Pemrograman Dengan C\".",
      highlights: [
        "Pursuing Bachelor's degree in Information Systems (2024 — 2028).",
        "Completed certification: \"Memulai Pemrograman Dengan C\".",
        "Applying systems analysis and frontend engineering to public Next.js & Web GIS projects.",
      ],
      photos: [
        { label: "Photo 01 · Campus", src: null },
        { label: "Photo 02 · Certification", src: null },
        { label: "Photo 03 · Study & Projects", src: null },
      ],
      skills: ["Information Systems", "Web Development", "C Programming"],
    },
  ],
  techStack: [
    {
      category: "Frontend & Code",
      description: "Core web frameworks and programming fundamentals for fast, structured apps.",
      items: ["Next.js 16", "React 19", "JavaScript (ES2025)", "C (Certified)"],
    },
    {
      category: "Styling & Motion",
      description: "Design tokens, responsive grids, and physics-based micro-interactions.",
      items: ["Tailwind CSS v4", "Motion", "Responsive Grids", "Dark / Light Themes"],
    },
    {
      category: "GIS & Web Tooling",
      description: "Spatial interfaces, version control, REST APIs, and cloud deployment.",
      items: ["Web GIS", "Git & GitHub", "REST APIs", "Vercel"],
    },
    {
      category: "Visual & Creative",
      description: "Illustration, graphic design, photography, videography, and post-editing.",
      items: ["Illustration", "Graphic Design", "Photography & Video", "Editing & Figma"],
    },
  ],
};
