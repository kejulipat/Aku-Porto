export const portfolioData = {
  name: "KejudiLipat",
  initials: "KL",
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
  role: "Information Systems Student · Full-Stack Web Developer",
  tagline:
    "Building clean, fast web applications and interactive spatial tools with Next.js, Tailwind CSS, and modern JavaScript.",
  availability: {
    available: true,
    label: "Open to opportunities",
  },
  location: "Indonesia (WIB / UTC+7)",
  email: "kyumathelegend@gmail.com",
  bio: [
    "I'm an Information Systems student and web developer focused on crafting minimalist, performant digital products—from operational Web GIS dashboards to responsive company profiles.",
    "I care deeply about clean architectural grids, thoughtful micro-interactions, and shipping practical software that feels effortless to use across desktop and mobile.",
  ],
  highlights: [
    {
      label: "Focus",
      value: "Web Apps & GIS",
      detail: "App Router, Interactive Maps & UI Systems",
    },
    {
      label: "Core Stack",
      value: "Next.js · Tailwind",
      detail: "React 19, Tailwind v4 & Motion",
    },
    {
      label: "Education",
      value: "Information Systems",
      detail: "Undergraduate · Indonesia",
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
      handle: "kyumathelegend@gmail.com",
      href: "mailto:kyumathelegend@gmail.com",
      icon: "mail",
    },
    // Edit these links when you're ready to connect your public profiles
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/kejulipat",
      href: "https://linkedin.com/in/kejulipat",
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
      featured: true,
      description:
        "Operational Web GIS application for reporting, spatial mapping, and monitoring forest and land fire (karhutla) response across Indonesia.",
      tags: ["Next.js", "JavaScript", "Web GIS", "Tailwind CSS"],
      liveUrl: "https://petahotpsotindonesia.vercel.app/",
      repoUrl: "https://github.com/kejulipat/HotMap",
    },
    {
      title: "Ruang Gemilang Karya",
      year: "2026",
      featured: true,
      description:
        "Official company profile website for PT Ruang Gemilang Kreatif engineered with Next.js App Router, clean typography, and responsive Tailwind CSS layouts.",
      tags: ["Next.js", "App Router", "Tailwind CSS", "JavaScript"],
      liveUrl: "https://ruang2k.vercel.app/",
      repoUrl: "https://github.com/kejulipat/Ruang-Gemilang-Karya",
    },
    {
      title: "SMAN 3 Kota Serang",
      year: "2025",
      featured: true,
      description:
        "Modern school profile web application built with Next.js and React, featuring structured information architecture and mobile-first navigation.",
      tags: ["Next.js", "React", "Tailwind CSS"],
      liveUrl: "https://sman3kotaserang.vercel.app",
      repoUrl: "https://github.com/kejulipat/Bljr-Nextjs",
    },
  ],
  experience: [
    {
      period: "2024 — Present",
      role: "Freelance & Project Web Developer",
      organization: "Independent",
      type: "Projects",
      summary:
        "Designing and shipping full-stack web applications, company profiles, and operational Web GIS tools using Next.js, React, and Tailwind CSS.",
      skills: ["Next.js", "React", "Tailwind CSS", "Web GIS", "Vercel"],
    },
    {
      period: "2023 — Present",
      role: "Information Systems Undergraduate",
      organization: "University",
      type: "Education",
      summary:
        "Studying software engineering, database systems, spatial information systems, and human-computer interaction while building real-world web projects.",
      skills: ["System Analysis", "JavaScript", "UI/UX", "Git & GitHub"],
    },
  ],
  techStack: [
    {
      category: "Frontend",
      items: ["Next.js 16", "React 19", "JavaScript (ES2025)", "HTML5 / CSS3"],
    },
    {
      category: "Styling & Motion",
      items: ["Tailwind CSS v4", "Motion", "Responsive Grid Systems", "Dark / Light Themes"],
    },
    {
      category: "GIS & Tooling",
      items: ["Web GIS", "Git & GitHub", "REST APIs", "Vercel"],
    },
  ],
};
