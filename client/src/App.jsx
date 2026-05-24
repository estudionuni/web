import { useState, useEffect, useRef } from "react";
import {
  SiReact, SiNodedotjs, SiMongodb, SiTailwindcss, SiVite, SiJavascript,
  SiExpress, SiGithub, SiLinkedin, SiWhatsapp, SiVercel, SiFigma
} from "react-icons/si";
import {
  HiOutlineCode, HiOutlineDeviceMobile, HiOutlineShoppingCart, HiOutlineOfficeBuilding,
  HiOutlineChevronDown, HiOutlineMenu, HiOutlineX, HiOutlineArrowRight,
  HiOutlineMail, HiOutlineGlobe, HiOutlineLightningBolt, HiOutlineSparkles,
  HiOutlineCog, HiOutlineBriefcase, HiOutlineUser, HiOutlineHome
} from "react-icons/hi";

// ─── PALETTE ───────────────────────────────────────────────────────────────
// Base: #0d0f14 | Surface: #111318 | Card: #161a22 | Border: #1e2330
// Accent blue: #006ffe | Text: #fefdfe | Muted: #5a6478
// ───────────────────────────────────────────────────────────────────────────

const WHATSAPP = "https://wa.me/541128353615?text=Hola%20Nuni!%20Vi%20tu%20portfolio%20y%20quiero%20hablar%20de%20un%20proyecto.";

// ── SVG Logo mark ──────────────────────────────────────────────────────────
function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 1254 1254" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill="#fefdfe" d="m530.5 194.44c-7.7 1.25-18.95 3.5-25 5.01-6.05 1.52-16.63 4.81-23.5 7.33-6.88 2.52-18.8 7.79-26.5 11.72-7.7 3.93-17.38 9.33-21.5 12.01-4.13 2.69-10.88 7.37-15 10.42-4.13 3.04-10.43 8.05-14 11.13-3.57 3.07-10.72 9.83-15.87 15.02-5.15 5.18-12.99 13.92-17.4 19.42-4.42 5.5-10.71 14.05-13.97 19-3.27 4.95-8.36 13.27-11.31 18.5-2.96 5.23-7.24 13.77-9.5 19-2.27 5.23-6.05 15.13-8.4 22-2.36 6.88-5.22 16.55-6.37 21.5-1.14 4.95-2.78 14.4-3.63 21-1.36 10.5-1.56 37.29-1.56 214 0 175.59-.2 203.31-1.52 212-.84 5.5-2.85 13.83-4.48 18.5-1.63 4.67-5.11 12.06-7.73 16.41-2.62 4.35-7.69 10.92-11.26 14.58-3.57 3.67-9.65 8.69-13.5 11.16-3.85 2.47-9.7 5.63-13 7.04-3.3 1.4-9.6 3.34-14 4.32-6 1.32-10.76 1.64-19 1.29-9-.38-12.64-1.04-20-3.63-4.95-1.74-11.47-4.62-14.5-6.42-3.03-1.79-9.34-7.08-14.04-11.75-5.26-5.24-9.75-10.8-11.7-14.5-1.74-3.3-4.13-9.83-5.31-14.5-1.18-4.67-3.52-11.2-5.2-14.5-1.67-3.3-5.79-8.85-9.15-12.34-4.3-4.46-8.17-7.31-13.1-9.65-3.85-1.82-9.36-3.81-12.25-4.41-2.89-.61-7.39-1.09-10-1.08-2.61.01-7.45.73-10.75 1.6-3.3.87-8.47 2.85-11.5 4.39-3.03 1.55-7.3 4.35-9.5 6.22-2.2 1.88-5.94 6.31-8.31 9.84-2.37 3.54-5.21 9.35-6.3 12.93-1.27 4.11-2.01 9.44-2.04 14.5-.02 4.62.81 11.59 1.96 16.5 1.1 4.67 3.56 12.55 5.46 17.5 1.9 4.95 4.81 11.7 6.47 15 1.66 3.3 6.19 10.73 10.07 16.5 3.88 5.77 10.25 14.1 14.15 18.5 3.9 4.4 10.57 11.07 14.82 14.82 4.24 3.75 12.67 10.14 18.72 14.2 6.05 4.06 15.72 9.59 21.5 12.3 5.78 2.71 14.78 6.35 20 8.09 5.22 1.75 13.78 4.05 19 5.11 5.22 1.07 15.57 2.46 23 3.1 10.29.89 16.48.89 26 0 6.87-.64 17.68-2.33 24-3.75 6.32-1.42 15.55-4.05 20.5-5.84 4.95-1.8 13.95-5.74 20-8.78 6.05-3.03 15.05-8.23 20-11.55 4.95-3.31 13.5-10.02 19-14.9 5.5-4.87 13.5-13.12 17.77-18.33 4.28-5.21 10.05-12.85 12.83-16.97 2.78-4.13 7.92-13.35 11.43-20.5 3.51-7.15 7.93-17.5 9.82-23 1.89-5.5 4.73-15.63 6.3-22.5l2.85-12.5c1.03-369.19 1.49-425.68 2.37-430.5.65-3.57 1.89-9.2 2.76-12.5.86-3.3 2.91-9.38 4.56-13.5 1.64-4.13 5.2-11.77 7.9-17 2.7-5.23 7.83-13.55 11.38-18.5 3.56-4.95 10.47-13.05 15.37-18 4.89-4.95 13.12-12.03 18.28-15.72 5.16-3.7 14.33-9.17 20.38-12.16 6.05-2.99 14.83-6.78 19.5-8.43 4.67-1.64 13.45-3.97 19.5-5.16 6.05-1.19 15.95-2.41 22-2.72 6.06-.3 15.27-.03 20.5.61 5.23.63 14 2.33 19.5 3.77 5.5 1.43 13.6 4.12 18 5.97 4.4 1.85 11.6 5.45 16 8.01 4.4 2.55 10.92 6.86 14.5 9.58 3.58 2.71 36.62 33.8 73.43 69.09 36.81 35.29 71.12 68.21 76.23 73.16l9.29 9 .55 284c3.49 10.46 6.44 16.31 8.8 19.75 2.37 3.44 6.98 8.3 10.25 10.81 3.27 2.5 8.65 5.61 11.95 6.91 4.38 1.72 8.7 2.48 16 2.81 7.59.36 11.45.05 16-1.26 3.3-.95 8.02-2.75 10.5-3.99 2.48-1.24 7.2-4.72 10.5-7.74 4.04-3.68 7.28-7.9 9.91-12.88 2.53-4.8 4.31-9.88 5.05-14.41.82-5.04 1.12-48.38 1.08-154.5-.07-136.59-.2-148.02-1.81-154.5-.96-3.85-3.25-10.15-5.09-14-1.84-3.85-5.1-9.28-7.25-12.07-2.14-2.79-11.31-12.22-20.39-20.95-9.08-8.74-34.5-33.48-56.5-54.97-22-21.49-51.25-49.9-65-63.12-13.75-13.22-28.15-26.96-32-30.52-3.85-3.57-11.27-9.66-16.5-13.54-5.23-3.88-12.65-8.99-16.5-11.36-3.85-2.37-12.17-6.87-18.5-10.01-6.33-3.14-16.45-7.53-22.5-9.74-6.05-2.22-16.63-5.41-23.5-7.1-6.88-1.69-18.58-3.99-26-5.11-10.16-1.53-18.08-2-32-1.93-14.03.08-21.88.65-32.5 2.36z"/>
      <path fill="#006ffe" d="m1083 316.1c-4.13 1.09-10.2 3.41-13.5 5.15-3.56 1.88-9.15 6.34-13.75 10.96-4.73 4.75-8.87 10.03-10.61 13.54-1.57 3.16-3.71 8.22-4.75 11.25-1.44 4.22-1.88 8.29-1.85 17.5.03 9.92.43 13.13 2.33 18.5 1.27 3.57 3.8 8.97 5.63 12 1.83 3.02 5.28 7.69 7.66 10.38 2.39 2.68 7.49 6.94 11.34 9.46 3.85 2.52 10.15 5.65 14 6.96 5.48 1.87 9.28 2.41 17.5 2.5 7.49.08 12.22-.4 16.5-1.68 3.3-.99 8.7-3.21 12-4.94 3.58-1.88 9.24-6.38 14.03-11.17 5.94-5.92 9-9.97 11.74-15.51 2.03-4.13 4.41-11.1 5.29-15.5 1.04-5.23 1.39-10.42 1.01-15-.31-3.85-1.29-9.48-2.17-12.5-.87-3.03-3.24-8.62-5.25-12.44-2.24-4.25-6.36-9.67-10.66-14-4.92-4.96-9.23-8.17-14.5-10.79-4.16-2.08-10.93-4.41-15.24-5.25-4.26-.84-10.34-1.5-13.5-1.46-3.16.03-9.13.95-13.25 2.04z"/>
      <path fill="#fefdfe" d="m578 451.62c-3.02.82-7.75 2.78-10.5 4.35-2.75 1.58-7.16 5.04-9.8 7.7-2.65 2.66-6.1 7.08-7.67 9.83-1.58 2.75-3.57 7.7-4.43 11-1.38 5.31-1.57 22.85-1.58 152.25-.02 125.1.19 147.37 1.46 154 .87 4.55 3.13 11.06 5.46 15.75 2.18 4.4 5.9 10.3 8.26 13.12 2.37 2.81 9.25 9.78 15.3 15.47 6.05 5.69 44.08 42.79 84.5 82.43 40.42 39.65 78.47 76.78 84.53 82.53 6.07 5.75 14.4 12.98 18.5 16.06 4.11 3.09 11.3 8.12 15.97 11.17 4.67 3.06 13.45 8.07 19.5 11.15 6.05 3.07 15.5 7.36 21 9.52 5.5 2.16 15.4 5.49 22 7.4 6.6 1.91 18.98 4.63 27.5 6.05 13.3 2.22 18.55 2.59 37 2.59 18.45 0 23.7-.37 37-2.59 8.52-1.42 20.9-4.13 27.5-6.03 6.6-1.9 17.17-5.52 23.5-8.04 6.33-2.52 14.65-6.15 18.5-8.07 3.85-1.92 10.83-5.77 15.5-8.57 4.67-2.79 11.42-7.1 15-9.57 3.58-2.47 9.65-6.99 13.5-10.03 3.85-3.04 11.22-9.6 16.38-14.56 5.15-4.97 12.96-13.3 17.35-18.53 4.39-5.23 11.88-15.35 16.64-22.5 4.77-7.15 10.97-17.5 13.79-23 2.82-5.5 6.93-14.27 9.12-19.5 2.2-5.23 5.59-14.45 7.53-20.5 1.94-6.05 4.75-16.85 6.24-24 1.49-7.15 3.27-17.73 3.96-23.5.95-7.91 1.29-45.41 1.37-152.25.11-126.96-.05-142.4-1.48-148-.88-3.44-2.86-8.73-4.4-11.75-1.53-3.02-4.75-7.72-7.14-10.43-2.4-2.72-7.06-6.68-10.36-8.8-3.3-2.13-8.92-4.75-12.5-5.84-4.26-1.29-9.34-1.97-14.75-1.95-5.65.01-10.22.68-14.5 2.11-3.44 1.14-7.83 3.02-9.75 4.18-1.92 1.15-5.28 3.47-7.44 5.16-2.17 1.69-5.91 5.77-8.31 9.07-2.4 3.3-5.28 8.48-6.39 11.5-1.12 3.02-2.44 7.98-2.94 11-.5 3.07-.94 66.68-.99 144-.06 82.32-.48 141.54-1.06 146-.53 4.12-1.87 11.1-2.98 15.5-1.11 4.4-3.15 11.15-4.53 15-1.39 3.85-4.24 10.6-6.35 15-2.11 4.4-6.19 11.6-9.06 16-2.86 4.4-8.19 11.54-11.83 15.88-3.64 4.33-10 10.78-14.12 14.33-4.13 3.54-10.42 8.4-14 10.79-3.58 2.4-10.55 6.42-15.5 8.96-4.95 2.53-13.73 6.13-19.5 7.99-5.77 1.86-13.2 3.87-16.5 4.46-3.3.59-10.73 1.55-16.5 2.13-7.53.76-13.76.75-22-.04-6.33-.62-15.33-2-20-3.09-4.67-1.09-12.33-3.36-17-5.05-4.67-1.69-13-5.51-18.5-8.49-5.5-2.97-14.03-8.44-18.96-12.14-5.14-3.86-36.02-32.95-72.5-68.28-34.95-33.85-72.31-70-83.04-80.33-10.73-10.32-20.51-20.43-21.74-22.45-1.24-2.02-2.92-6.15-3.74-9.17-1.29-4.75-1.5-23.1-1.5-134 0-84.15-.36-130.4-1.03-134-.57-3.02-2.37-8.31-4.01-11.75-1.64-3.44-5.34-8.77-8.23-11.86-2.89-3.08-7.27-6.77-9.75-8.21-2.48-1.43-7.09-3.4-10.25-4.39-3.29-1.02-8.63-1.76-12.5-1.72-3.71.03-9.23.73-12.25 1.55z"/>
      <path fill="#006ffe" d="m106 630.4c-3.58.74-10.1 3.08-14.5 5.2-6.08 2.93-9.81 5.66-15.51 11.38-4.31 4.31-8.86 10.08-10.68 13.52-1.74 3.3-4.1 9.38-5.24 13.5-1.25 4.51-2.08 10.49-2.08 15 0 4.13.69 10.2 1.54 13.5.85 3.3 2.91 8.92 4.58 12.5 1.67 3.58 4.67 8.52 6.67 11 1.99 2.48 5.45 6.16 7.67 8.2 2.23 2.03 6.52 5.18 9.53 7 3.01 1.81 7.96 4.17 11 5.23 3.78 1.32 9.15 2.06 17.02 2.34 10.54.38 12.21.18 20-2.4 4.68-1.54 10.97-4.45 14-6.47 3.03-2.01 8.2-6.56 11.5-10.11 3.52-3.78 7.51-9.52 9.65-13.87 2-4.08 4.24-9.9 4.97-12.92.73-3.02 1.31-9.55 1.3-14.5-.02-6.44-.67-11.13-2.3-16.5-1.26-4.12-3.31-9.3-4.57-11.5-1.26-2.2-4.51-6.7-7.23-10-2.72-3.3-8.07-8.12-11.88-10.71-3.96-2.68-10.38-5.84-14.94-7.34-5.01-1.64-10.99-2.77-16-3.01-4.45-.21-10.89.21-14.5.96z"/>
    </svg>
  );
}

// ── Reusable ──────────────────────────────────────────────────────────────
function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border border-[#1e2330] bg-[#161a22] text-[#5a6478]">
      {children}
    </span>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <span className="w-6 h-px bg-[#006ffe]" />
      <span className="text-xs uppercase tracking-[0.2em] text-[#006ffe] font-medium">{children}</span>
    </div>
  );
}

function GlowDot() {
  return (
    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#006ffe] shadow-[0_0_8px_#006ffe]" />
  );
}

// ── Data ──────────────────────────────────────────────────────────────────
const navLinks = [
  { id: "inicio", label: "Inicio", icon: <HiOutlineHome size={16} /> },
  { id: "sobre-mi", label: "Sobre mí", icon: <HiOutlineUser size={16} /> },
  { id: "servicios", label: "Servicios", icon: <HiOutlineCog size={16} /> },
  { id: "proyectos", label: "Proyectos", icon: <HiOutlineCode size={16} /> },
  { id: "contacto", label: "Contacto", icon: <HiOutlineMail size={16} /> },
];

const stack = [
  { icon: <SiReact size={18} />, label: "React" },
  { icon: <SiNodedotjs size={18} />, label: "Node.js" },
  { icon: <SiMongodb size={18} />, label: "MongoDB" },
  { icon: <SiExpress size={18} />, label: "Express" },
  { icon: <SiVite size={18} />, label: "Vite" },
  { icon: <SiTailwindcss size={18} />, label: "Tailwind" },
  { icon: <SiJavascript size={18} />, label: "JavaScript" },
  { icon: <SiVercel size={18} />, label: "Vercel" },
  { icon: <SiFigma size={18} />, label: "Figma" },
];

const services = [
  {
    icon: <HiOutlineCode size={20} />,
    title: "Desarrollo Web",
    desc: "Aplicaciones web full-stack modernas con React, Node.js y MongoDB. Desde MVPs hasta sistemas escalables.",
    tags: ["React", "MERN", "API REST"],
  },
  {
    icon: <HiOutlineDeviceMobile size={20} />,
    title: "UI/UX & Design Systems",
    desc: "Interfaces limpias, jerarquizadas y responsivas. Diseño funcional que comunica y convierte.",
    tags: ["Tailwind", "Figma", "Responsive"],
  },
  {
    icon: <HiOutlineShoppingCart size={20} />,
    title: "E-commerce & Landing Pages",
    desc: "Tiendas online y landings de alta conversión para negocios de cualquier rubro.",
    tags: ["Landing", "E-commerce", "SEO"],
  },
  {
    icon: <HiOutlineOfficeBuilding size={20} />,
    title: "Soluciones para Empresas",
    desc: "Dashboards, sistemas de gestión y automatizaciones pensadas para equipos que crecen.",
    tags: ["Dashboard", "SaaS", "Gestión"],
  },
];

const projects = [
  {
    title: "NuniShop",
    category: "E-commerce",
    desc: "Tienda online full-stack con carrito, pagos y panel de administración. Pensada para escalar.",
    stack: ["React", "Node", "MongoDB"],
    color: "#006ffe",
    year: "2024",
  },
  {
    title: "GestiónPro",
    category: "SaaS / Dashboard",
    desc: "Sistema de gestión de clientes y facturación para PyMEs. Con roles y reportes en tiempo real.",
    stack: ["React", "Express", "MongoDB"],
    color: "#1a4fff",
    year: "2024",
  },
  {
    title: "LocalBrand",
    category: "Landing Page",
    desc: "Landing de alta conversión para una carnicería local. +60% de consultas en el primer mes.",
    stack: ["Vite", "Tailwind", "JS"],
    color: "#0055cc",
    year: "2023",
  },
  {
    title: "TaskFlow",
    category: "Productivity App",
    desc: "App de gestión de tareas en tiempo real con colaboración de equipo y notificaciones.",
    stack: ["React", "Node", "Socket.io"],
    color: "#003fa3",
    year: "2023",
  },
];

const faqs = [
  {
    q: "¿Cuánto tarda un proyecto?",
    a: "Depende del alcance. Una landing puede estar lista en 1–2 semanas. Un sistema completo puede llevar 4–8 semanas. Siempre defino plazos reales y los cumplo.",
  },
  {
    q: "¿Trabajás con cualquier rubro?",
    a: "Sí. Desde carnicerías y salones de belleza hasta startups y empresas digitales. La tecnología se adapta al negocio, no al revés.",
  },
  {
    q: "¿Hacés mantenimiento post-entrega?",
    a: "Sí. Ofrezco soporte post-lanzamiento y planes de mantenimiento mensual. Tu proyecto no queda abandonado.",
  },
  {
    q: "¿Puedo ver el código fuente?",
    a: "Siempre. Entrego el repositorio completo. Creés que es tuyo, lo es.",
  },
  {
    q: "¿Cómo es el proceso de trabajo?",
    a: "Primero una llamada para entender tu negocio. Luego diseño, desarrollo por etapas con feedback tuyo, QA y lanzamiento. Simple y transparente.",
  },
];

// ── Accordion Item ────────────────────────────────────────────────────────
function AccordionItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border-b border-[#1e2330] last:border-0 cursor-pointer group"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between py-5 gap-4">
        <span className="text-sm text-[#c8d0e0] font-medium group-hover:text-white transition-colors duration-200">{q}</span>
        <HiOutlineChevronDown
          size={16}
          className={`text-[#5a6478] flex-shrink-0 transition-transform duration-300 ${open ? "rotate-180 text-[#006ffe]" : ""}`}
        />
      </div>
      <div
        className={`overflow-hidden transition-all duration-300 ${open ? "max-h-40 pb-5" : "max-h-0"}`}
      >
        <p className="text-sm text-[#5a6478] leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

// ── Project Card ──────────────────────────────────────────────────────────
function ProjectCard({ p, idx }) {
  return (
    <div
      className="group relative bg-[#161a22] border border-[#1e2330] rounded-2xl p-6 overflow-hidden
                 hover:border-[#006ffe]/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,111,254,0.08)]"
      style={{ animationDelay: `${idx * 80}ms` }}
    >
      {/* top stripe */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, ${p.color}, transparent)` }}
      />
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs text-[#5a6478] mb-1">{p.category} · {p.year}</p>
          <h3 className="text-base font-semibold text-white">{p.title}</h3>
        </div>
        <HiOutlineArrowRight
          size={16}
          className="text-[#5a6478] group-hover:text-[#006ffe] group-hover:translate-x-1 transition-all duration-300 mt-1 flex-shrink-0"
        />
      </div>
      <p className="text-sm text-[#5a6478] leading-relaxed mb-5">{p.desc}</p>
      <div className="flex flex-wrap gap-1.5">
        {p.stack.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>
    </div>
  );
}

// ── Service Card ──────────────────────────────────────────────────────────
function ServiceCard({ s, idx }) {
  return (
    <div
      className="bg-[#161a22] border border-[#1e2330] rounded-2xl p-6
                 hover:border-[#006ffe]/25 hover:shadow-[0_0_32px_rgba(0,111,254,0.07)] transition-all duration-500 group"
      style={{ animationDelay: `${idx * 80}ms` }}
    >
      <div className="w-10 h-10 rounded-xl bg-[#0d0f14] border border-[#1e2330] flex items-center justify-center
                      text-[#006ffe] mb-4 group-hover:border-[#006ffe]/40 group-hover:shadow-[0_0_12px_rgba(0,111,254,0.2)] transition-all duration-300">
        {s.icon}
      </div>
      <h3 className="text-sm font-semibold text-white mb-2">{s.title}</h3>
      <p className="text-sm text-[#5a6478] leading-relaxed mb-4">{s.desc}</p>
      <div className="flex flex-wrap gap-1.5">
        {s.tags.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────
export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const [carouselIdx, setCarouselIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navLinks.map((l) => l.id);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setSidebarOpen(false);
  };

  // carousel auto-advance
  useEffect(() => {
    const t = setInterval(() => setCarouselIdx((i) => (i + 1) % projects.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* ── Google Fonts ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
        :root {
          --bg: #0d0f14;
          --surface: #111318;
          --card: #161a22;
          --border: #1e2330;
          --accent: #006ffe;
          --text: #fefdfe;
          --muted: #5a6478;
        }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: var(--bg); color: var(--text); font-family: 'Inter', sans-serif; }
        h1, h2, h3 { font-family: 'Inter', sans-serif; font-weight: 600; }
        .geist { font-family: 'Inter', sans-serif; letter-spacing: -0.02em; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }
        .blur-card { backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-blue {
          0%, 100% { box-shadow: 0 0 0 0 rgba(0,111,254,0.4); }
          50% { box-shadow: 0 0 0 6px rgba(0,111,254,0); }
        }
        .fade-up { animation: fadeUp 0.6s ease both; }
        .pulse-dot { animation: pulse-blue 2.5s ease-in-out infinite; }
        .hero-grid {
          background-image:
            linear-gradient(rgba(30,35,48,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(30,35,48,0.4) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        .noise::before {
          content: '';
          position: fixed;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
          opacity: 0.4;
        }
      `}</style>

      <div className="noise min-h-screen bg-[#0d0f14] text-[#fefdfe]">

        {/* ── NAVBAR ──────────────────────────────────────────────────── */}
        <header
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
            ${scrolled ? "bg-[#0d0f14]/90 blur-card border-b border-[#1e2330]" : "bg-transparent"}`}
        >
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            {/* logo */}
            <button onClick={() => scrollTo("inicio")} className="flex items-center gap-2.5 group">
              <LogoMark size={28} />
              <div className="hidden sm:block">
                <span className="text-xs font-medium text-[#5a6478] tracking-widest uppercase leading-none">Estudio</span>
                <div className="text-sm font-semibold text-white tracking-wide leading-none">Nuni</div>
              </div>
            </button>

            {/* desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((l) => (
                <button
                  key={l.id}
                  onClick={() => scrollTo(l.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-200
                    ${activeSection === l.id
                      ? "text-white bg-[#161a22] border border-[#1e2330]"
                      : "text-[#5a6478] hover:text-white"
                    }`}
                >
                  {l.label}
                </button>
              ))}
            </nav>

            {/* CTA + burger */}
            <div className="flex items-center gap-3">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#006ffe] text-white text-sm font-medium
                           hover:bg-[#1a7fff] transition-all duration-200 hover:shadow-[0_0_20px_rgba(0,111,254,0.4)]"
              >
                <SiWhatsapp size={14} />
                Hablemos
              </a>
              <button
                className="md:hidden text-[#5a6478] hover:text-white transition-colors p-1"
                onClick={() => setSidebarOpen(true)}
              >
                <HiOutlineMenu size={22} />
              </button>
            </div>
          </div>
        </header>

        {/* ── SIDEBAR (mobile) ─────────────────────────────────────────── */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-[100] flex">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
            <div className="relative ml-auto w-72 h-full bg-[#111318] border-l border-[#1e2330] p-6 flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2.5">
                  <LogoMark size={24} />
                  <span className="text-sm font-semibold">Estudio Nuni</span>
                </div>
                <button className="text-[#5a6478] hover:text-white" onClick={() => setSidebarOpen(false)}>
                  <HiOutlineX size={20} />
                </button>
              </div>
              <nav className="flex flex-col gap-1 flex-1">
                {navLinks.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => scrollTo(l.id)}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-left transition-all duration-200
                      ${activeSection === l.id
                        ? "bg-[#161a22] border border-[#1e2330] text-white"
                        : "text-[#5a6478] hover:text-white hover:bg-[#161a22]/50"
                      }`}
                  >
                    {l.icon}
                    {l.label}
                  </button>
                ))}
              </nav>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 mt-6 py-3 rounded-xl bg-[#006ffe] text-white text-sm font-medium
                           hover:shadow-[0_0_20px_rgba(0,111,254,0.4)] transition-all duration-200"
              >
                <SiWhatsapp size={16} />
                Hablemos por WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* ── HERO ────────────────────────────────────────────────────── */}
        <section id="inicio" className="relative min-h-screen flex items-center pt-16 hero-grid overflow-hidden">
          {/* glow blobs */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[#006ffe]/6 blur-[120px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] rounded-full bg-[#006ffe]/4 blur-[80px] pointer-events-none" />

          <div className="max-w-6xl mx-auto px-6 py-24 relative z-10">
            <div className="max-w-3xl fade-up">
              {/* availability badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1e2330] bg-[#161a22]/80 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
                <span className="text-xs text-[#5a6478]">Disponible para nuevos proyectos</span>
              </div>

              <h1 className="geist text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight mb-6">
                Desarrollo que{" "}
                <span className="relative">
                  <span className="text-[#006ffe]">funciona</span>
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-[#006ffe] to-transparent" />
                </span>
                ,<br />
                diseño que{" "}
                <span className="text-[#fefdfe]/60">comunica.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#5a6478] leading-relaxed mb-10 max-w-xl">
                Soy <strong className="text-[#c8d0e0] font-medium">Nuni</strong>, desarrollador full-stack MERN.
                Construyo productos digitales para negocios reales — desde una carnicería hasta una startup.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#006ffe] text-white text-sm font-medium
                             hover:bg-[#1a7fff] hover:shadow-[0_0_30px_rgba(0,111,254,0.5)] transition-all duration-300"
                >
                  <SiWhatsapp size={16} />
                  Empezar un proyecto
                </a>
                <button
                  onClick={() => scrollTo("proyectos")}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl border border-[#1e2330] text-[#5a6478] text-sm font-medium
                             hover:border-[#006ffe]/40 hover:text-white transition-all duration-300"
                >
                  Ver proyectos
                  <HiOutlineArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* stack row */}
            <div className="mt-20 fade-up" style={{ animationDelay: "200ms" }}>
              <p className="text-xs text-[#5a6478] uppercase tracking-widest mb-4">Stack tecnológico</p>
              <div className="flex flex-wrap gap-2">
                {stack.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#161a22] border border-[#1e2330]
                               text-[#5a6478] hover:text-white hover:border-[#006ffe]/30 transition-all duration-200 text-sm"
                  >
                    <span className="text-[#006ffe]">{s.icon}</span>
                    {s.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── SOBRE MÍ ────────────────────────────────────────────────── */}
        <section id="sobre-mi" className="py-24 relative">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <SectionLabel>Sobre mí</SectionLabel>
                <h2 className="geist text-3xl sm:text-4xl font-semibold leading-tight mb-6">
                  Código limpio.<br />
                  <span className="text-[#5a6478]">Resultados reales.</span>
                </h2>
                <p className="text-[#5a6478] text-sm leading-relaxed mb-4">
                  Soy Nuni, programador full-stack con foco en el stack MERN. Me formé de manera autodidacta y construí proyectos reales para negocios de distintos rubros.
                </p>
                <p className="text-[#5a6478] text-sm leading-relaxed mb-8">
                  No solo escribo código: entiendo el negocio, propongo soluciones y me comprometo con el resultado final. Trabajo con empresas chicas y grandes, siempre con el mismo nivel de atención.
                </p>
                <div className="flex gap-3">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1e2330] text-[#5a6478] text-sm
                                hover:text-white hover:border-[#006ffe]/30 transition-all duration-200">
                    <SiGithub size={16} /> GitHub
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1e2330] text-[#5a6478] text-sm
                                hover:text-white hover:border-[#006ffe]/30 transition-all duration-200">
                    <SiLinkedin size={16} /> LinkedIn
                  </a>
                </div>
              </div>

              {/* stat cards */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { n: "+20", label: "Proyectos entregados", icon: <HiOutlineBriefcase size={16} /> },
                  { n: "100%", label: "Código propio y limpio", icon: <HiOutlineCode size={16} /> },
                  { n: "3+", label: "Años de experiencia", icon: <HiOutlineSparkles size={16} /> },
                  { n: "∞", label: "Rubros atendidos", icon: <HiOutlineGlobe size={16} /> },
                ].map((s) => (
                  <div key={s.label}
                       className="bg-[#161a22] border border-[#1e2330] rounded-2xl p-5
                                  hover:border-[#006ffe]/25 hover:shadow-[0_0_24px_rgba(0,111,254,0.06)] transition-all duration-300">
                    <div className="text-[#006ffe] mb-3">{s.icon}</div>
                    <div className="geist text-2xl font-semibold text-white mb-1">{s.n}</div>
                    <div className="text-xs text-[#5a6478]">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── SERVICIOS ───────────────────────────────────────────────── */}
        <section id="servicios" className="py-24 border-t border-[#1e2330]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <SectionLabel>Servicios</SectionLabel>
              <h2 className="geist text-3xl sm:text-4xl font-semibold">
                ¿En qué puedo<br />
                <span className="text-[#5a6478]">ayudarte?</span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {services.map((s, i) => <ServiceCard key={s.title} s={s} idx={i} />)}
            </div>
          </div>
        </section>

        {/* ── PROYECTOS ── carousel + grid ─────────────────────────────── */}
        <section id="proyectos" className="py-24 border-t border-[#1e2330]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
              <div>
                <SectionLabel>Proyectos</SectionLabel>
                <h2 className="geist text-3xl sm:text-4xl font-semibold">
                  Trabajo real,<br />
                  <span className="text-[#5a6478]">impacto tangible.</span>
                </h2>
              </div>
              <p className="text-sm text-[#5a6478] max-w-xs">
                Proyectos de práctica con código limpio y arquitectura escalable.
              </p>
            </div>

            {/* Carousel (mobile visible) */}
            <div className="sm:hidden mb-6 relative overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${carouselIdx * 100}%)` }}
              >
                {projects.map((p) => (
                  <div key={p.title} className="min-w-full">
                    <ProjectCard p={p} idx={0} />
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-1.5 mt-4">
                {projects.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCarouselIdx(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300
                      ${i === carouselIdx ? "bg-[#006ffe] w-4" : "bg-[#1e2330]"}`}
                  />
                ))}
              </div>
            </div>

            {/* Grid (sm+) */}
            <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {projects.map((p, i) => <ProjectCard key={p.title} p={p} idx={i} />)}
            </div>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────────── */}
        <section className="py-24 border-t border-[#1e2330]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <SectionLabel>Preguntas frecuentes</SectionLabel>
                <h2 className="geist text-3xl sm:text-4xl font-semibold mb-4">
                  Todo lo que<br />
                  <span className="text-[#5a6478]">necesitás saber.</span>
                </h2>
                <p className="text-sm text-[#5a6478] leading-relaxed">
                  Si tenés alguna duda que no está acá, mandame un mensaje. Respondo rápido.
                </p>
              </div>
              <div className="bg-[#161a22] border border-[#1e2330] rounded-2xl px-6 divide-y-0">
                {faqs.map((f) => <AccordionItem key={f.q} q={f.q} a={f.a} />)}
              </div>
            </div>
          </div>
        </section>

        {/* ── CONTACTO / CTA ──────────────────────────────────────────── */}
        <section id="contacto" className="py-24 border-t border-[#1e2330]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="relative bg-[#161a22] border border-[#1e2330] rounded-3xl overflow-hidden p-10 sm:p-16 text-center">
              {/* glow center */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-80 h-80 rounded-full bg-[#006ffe]/8 blur-[80px]" />
              </div>
              {/* top line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#006ffe]/60 to-transparent" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#006ffe]/30 bg-[#006ffe]/10 mb-6">
                  <GlowDot />
                  <span className="text-xs text-[#006ffe] font-medium">Respondo en menos de 24hs</span>
                </div>
                <h2 className="geist text-3xl sm:text-5xl font-semibold mb-4">
                  ¿Tenés un proyecto<br className="hidden sm:block" /> en mente?
                </h2>
                <p className="text-[#5a6478] text-sm sm:text-base max-w-md mx-auto mb-10 leading-relaxed">
                  Hablemos. Sin compromiso. Te cuento cómo puedo ayudar a tu negocio a crecer con tecnología.
                </p>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-[#006ffe] text-white font-medium text-sm
                             hover:bg-[#1a7fff] hover:shadow-[0_0_40px_rgba(0,111,254,0.6)] transition-all duration-300 group"
                >
                  <SiWhatsapp size={18} />
                  Escribime por WhatsApp
                  <HiOutlineArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── FOOTER ──────────────────────────────────────────────────── */}
        <footer className="border-t border-[#1e2330] py-10">
          <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <LogoMark size={20} />
              <span className="text-sm text-[#5a6478]">Estudio Nuni</span>
              <span className="text-[#1e2330]">·</span>
              <span className="text-xs text-[#5a6478]">Desarrollo Full-Stack</span>
            </div>
            <div className="flex items-center gap-4 text-[#5a6478]">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                 className="hover:text-white transition-colors duration-200"><SiGithub size={16} /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                 className="hover:text-white transition-colors duration-200"><SiLinkedin size={16} /></a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"
                 className="hover:text-[#006ffe] transition-colors duration-200"><SiWhatsapp size={16} /></a>
            </div>
            <p className="text-xs text-[#5a6478]">© 2024 Estudio Nuni</p>
          </div>
        </footer>

      </div>
    </>
  );
}
