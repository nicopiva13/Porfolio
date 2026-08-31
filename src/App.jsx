import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowUpRight, ArrowRight, Layers, Sun, Moon, User, Code2, Dumbbell, ShoppingBag, Boxes, Sparkles, TrendingUp } from 'lucide-react';

// --- ÍCONOS CUSTOM ---

const WhatsappIcon = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

// --- SISTEMA DE COLORES PARA TAGS (ADAPTABLE A DARK MODE) ---
const TAG_COLORS = {
  "Flutter": "text-sky-600 bg-sky-100 border-sky-200",
  "PostgreSQL": "text-slate-700 bg-slate-100 border-slate-200",
  "VPS": "text-gray-700 bg-gray-100 border-gray-200",
  "Angular": "text-red-700 bg-red-100 border-red-200",
  "React": "text-blue-700 bg-blue-100 border-blue-200",
  "Node.js": "text-green-700 bg-green-100 border-green-200",
  "PHP": "text-indigo-700 bg-indigo-100 border-indigo-200",
  "Laravel": "text-rose-700 bg-rose-100 border-rose-200",
  "SQL": "text-orange-700 bg-orange-100 border-orange-200",
  "Next.js": "text-slate-800 bg-slate-100 border-slate-300",
  "TypeScript": "text-blue-700 bg-blue-100 border-blue-200",
  "JavaScript": "text-yellow-700 bg-yellow-100 border-yellow-200",
  "Tailwind": "text-cyan-700 bg-cyan-100 border-cyan-200",
  "Cloudflare": "text-orange-700 bg-orange-100 border-orange-200",
  "Mercado Pago": "text-sky-700 bg-sky-100 border-sky-200",
  "Webhooks": "text-slate-700 bg-slate-100 border-slate-200",
  "envia.com": "text-sky-700 bg-sky-100 border-sky-200",
  "Cloudflare Workers": "text-orange-700 bg-orange-100 border-orange-200",
  "APIs de IA (LLM)": "text-purple-700 bg-purple-100 border-purple-200",
  "AI APIs (LLM)": "text-purple-700 bg-purple-100 border-purple-200",
  "PWA": "text-teal-700 bg-teal-100 border-teal-200",
  "IA": "text-purple-700 bg-purple-100 border-purple-200",
  "AI": "text-purple-700 bg-purple-100 border-purple-200",
  "Claude Code": "text-purple-700 bg-purple-100 border-purple-200",
  "Cursor": "text-purple-700 bg-purple-100 border-purple-200",
  "GitHub Copilot": "text-purple-700 bg-purple-100 border-purple-200",
  "Docker": "text-sky-700 bg-sky-100 border-sky-200",
  "AWS": "text-amber-700 bg-amber-100 border-amber-200",
  "Linux": "text-gray-700 bg-gray-100 border-gray-200",
  "Git": "text-orange-700 bg-orange-100 border-orange-200",
  "REST APIs": "text-slate-700 bg-slate-100 border-slate-200",
  "APIs REST": "text-slate-700 bg-slate-100 border-slate-200",
  "default": "text-slate-600 bg-slate-100 border-slate-200"
};

// --- DATOS ESTÁTICOS (no dependen del idioma) ---
const DATA = {
  name: "Mario Nicolas Piva",
  role: "Full Stack Developer · AI-native",
  coreStack: "React · TypeScript · Next.js · Angular · Node.js · Laravel",
  location: "Argentina",
  social: {
    github: "https://github.com/nicopiva13",
    linkedin: "https://www.linkedin.com/in/nicolaspiva/",
    email: "mailto:nicopiva13@gmail.com",
    whatsapp: "https://wa.me/5493535621468"
  },
  experience: [
    {
      company: "DoctaInnova",
      role: "Co-Founder & Full Stack Developer",
      link: "https://doctainnova.com",
      icon: Code2,
      iconColor: "text-blue-500",
      tags: ["React", "Next.js", "TypeScript", "Laravel", "IA", "Cloudflare", "PostgreSQL"]
    },
    {
      company: "Maser Informática",
      role: "Full Stack Developer",
      logoUrl: "https://www.maserinformatica.com/assets/img/logo.png",
      link: "https://www.maserinformatica.com/index.php",
      icon: Code2,
      iconColor: "text-sky-500",
      tags: ["PHP", "Laravel", "Angular", "React", "Node.js", "SQL"],
      logoBg: "bg-[#1565C0]",
      logoPadding: "p-2",
      logoFit: "object-contain"
    }
  ],
  projects: [
    {
      title: "Tiendoo",
      link: "https://tiendoo.app",
      logoUrl: "/tiendoo-logo.png",
      logoBg: "bg-white",
      logoFit: "object-contain",
      logoPadding: "p-1.5",
      icon: ShoppingBag,
      iconColor: "text-emerald-500",
      tags: ["Next.js", "REST APIs", "Mercado Pago", "IA"]
    },
    {
      title: "GymAr",
      link: "https://gymar.app",
      logoUrl: "/gymar-logo.png",
      logoBg: "bg-white",
      logoFit: "object-contain",
      logoPadding: "p-1.5",
      icon: Dumbbell,
      iconColor: "text-rose-500",
      tags: ["React", "TypeScript", "PHP", "Cloudflare", "PWA"]
    },
    {
      title: "Coronel Mayorista",
      link: "https://coronelmayorista.com/",
      logoUrl: "/coronellogo.png",
      logoBg: "bg-white",
      logoFit: "object-contain",
      logoPadding: "p-2",
      icon: Boxes,
      iconColor: "text-slate-500",
      tags: ["PHP", "Laravel", "Angular"]
    }
  ]
};

// --- TRADUCCIONES (ES / EN) ---
const CONTENT = {
  es: {
    langLabel: "ES",
    nav: [
      { label: "Experiencia", href: "#experience" },
      { label: "Stack", href: "#stack" },
      { label: "Proyectos", href: "#projects" },
      { label: "Sobre mí", href: "#about" },
      { label: "Contacto", href: "#contact" }
    ],
    availability: "Disponible para trabajar",
    bio: "Construyo productos web y sistemas de e-commerce en producción, de punta a punta. Co-fundador de DoctaInnova (Tiendoo, GymAr) y dev del e-commerce B2B Coronel Mayorista. Trabajo AI-native con Claude Code y Cursor, revisando y testeando cada salida. 🇦🇷",
    ctaProjects: "Ver proyectos",
    ctaContact: "Hablemos",
    stats: [
      { value: "+3 años", label: "en producción" },
      { value: "~5.200", label: "clientes B2B" },
      { value: "~6.500", label: "pedidos / mes" }
    ],
    sectionExperience: "Experiencia",
    sectionStack: "Stack en acción",
    sectionProjects: "Proyectos Destacados",
    sectionAbout: "Sobre mí",
    skills: [
      { label: "Desarrollo web de punta a punta", accent: true, desc: "Diseño y construyo la aplicación completa, del front al back.", items: ["React", "TypeScript", "Next.js", "Angular", "Node.js", "Laravel", "PHP", "Tailwind"] },
      { label: "Integraciones & APIs", desc: "Conecto pagos, logística y asistentes de IA a sistemas en producción.", items: ["REST APIs", "Mercado Pago", "Webhooks", "envia.com", "APIs de IA (LLM)", "PostgreSQL", "SQL"] },
      { label: "AI-native workflow", ai: true, desc: "Uso IA para entregar más rápido, revisando y testeando cada salida.", items: ["Claude Code", "Cursor", "GitHub Copilot"] },
      { label: "Deploy & producción", desc: "Despliego y mantengo apps estables con miles de usuarios reales.", items: ["Docker", "Cloudflare", "Cloudflare Workers", "Linux", "Git", "VPS"] }
    ],
    about: (
      <>
        <p className="mb-4">
          Me llamo Mario Nicolas, pero me dicen <span className="font-semibold">Nico</span>.
          Empecé a programar hace más de 3 años, cuando descubrí que con código podía resolver problemas reales.
          Hoy soy Full Stack Developer y co-fundador de <span className="font-semibold">DoctaInnova</span>,
          donde construyo productos propios como <span className="font-semibold">Tiendoo</span> y <span className="font-semibold">GymAr</span>.
        </p>
        <p className="mb-4">
          Trabajo <span className="font-semibold">AI-native</span>: uso Claude Code y Cursor todos los días para entregar más rápido,
          siempre revisando y testeando lo que genero. Mi fuerte es el desarrollo web de punta a punta —
          <span className="font-semibold"> React, TypeScript, Next.js y Angular</span> en el frontend, <span className="font-semibold">Node.js y PHP/Laravel</span> en el backend, con <span className="font-semibold">PostgreSQL/SQL</span> como capa de datos —
          con foco en APIs REST e integraciones (pagos, logística, IA). Hoy mantengo en producción un e-commerce B2B con <span className="font-semibold">~5.200 clientes</span> y <span className="font-semibold">~6.500 pedidos/mes</span>.
        </p>
        <p>
          Más allá de la pantalla, soy fanático del <span className="font-semibold">gimnasio</span> y de <span className="font-semibold">viajar</span>: son mi forma de despejar la cabeza y volver al código con más energía.
          Creo que la tecnología existe para resolver problemas reales y hacerle la vida más simple a las personas y a los negocios.
          Mi objetivo es seguir construyendo productos que aporten valor y que disfrute mantener y hacer crecer.
        </p>
      </>
    ),
    experience: [
      {
        period: "2026 — Actualidad",
        desc: "Estudio de desarrollo co-fundado. Construyo productos SaaS y de e-commerce propios (Tiendoo, GymAr) de punta a punta, integrando pagos, logística y asistentes de IA. Flujo de trabajo AI-native con Claude Code y Cursor."
      },
      {
        period: "2023 — Actualidad",
        desc: "Desarrollo y mantengo sistemas de gestión y plataformas de e-commerce, incluyendo Coronel Mayorista, un e-commerce B2B mayorista. Diseño de APIs REST, integraciones (pagos, logística) y despliegues estables en producción.",
        metric: "~5.200 clientes · ~6.500 pedidos/mes en producción"
      }
    ],
    projects: [
      { desc: "Plataforma de e-commerce para pymes con un asistente de ventas por IA que vende 24/7, cobros con Mercado Pago y envíos integrados vía envia.com.", contribution: "Desarrollé el asistente de ventas con IA (API de LLM), integré Mercado Pago con webhooks y la logística vía envia.com, y construí la API REST." },
      { desc: "Software SaaS de gestión para gimnasios: administración de socios, cuotas, control de accesos y métricas. PWA instalable, con inyección de SEO por ruta vía Cloudflare Workers.", contribution: "Construí el SaaS de punta a punta en React + TypeScript sobre PHP, la PWA instalable y la inyección de SEO por ruta con Cloudflare Workers." },
      { desc: "E-commerce mayorista B2B con ~5.200 clientes y ~6.500 pedidos/mes: catálogo masivo, pedidos mayoristas y logística. API REST en PHP/Laravel + Angular.", contribution: "Optimicé la obtención del carrito en la API PHP (pedidos con muchos artículos), desarrollé el módulo de logística (Andreani) y componentes a medida en Angular." }
    ],
    contributionLabel: "Mi aporte",
    contactTitle: "¿Construimos algo?",
    contactText: "Estoy abierto a oportunidades Full Stack / Software Engineer — presencial en Córdoba, híbrido o remoto (y abierto a relocar). Si te interesa mi perfil, hablemos.",
    contactEmailCta: "Escribime por email",
    footerRole: "Full Stack Developer · AI-native"
  },
  en: {
    langLabel: "EN",
    nav: [
      { label: "Experience", href: "#experience" },
      { label: "Stack", href: "#stack" },
      { label: "Projects", href: "#projects" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" }
    ],
    availability: "Available for work",
    bio: "I build production web products and e-commerce systems, end to end. Co-founder of DoctaInnova (Tiendoo, GymAr) and developer of the B2B e-commerce Coronel Mayorista. I work AI-native with Claude Code and Cursor, reviewing and testing every output. 🇦🇷",
    ctaProjects: "View projects",
    ctaContact: "Let's talk",
    stats: [
      { value: "3+ years", label: "in production" },
      { value: "~5,200", label: "B2B clients" },
      { value: "~6,500", label: "orders / month" }
    ],
    sectionExperience: "Experience",
    sectionStack: "Stack in action",
    sectionProjects: "Featured Projects",
    sectionAbout: "About Me",
    skills: [
      { label: "End-to-end web development", accent: true, desc: "I design and build the whole app, from front to back.", items: ["React", "TypeScript", "Next.js", "Angular", "Node.js", "Laravel", "PHP", "Tailwind"] },
      { label: "Integrations & APIs", desc: "I wire payments, logistics and AI assistants into production systems.", items: ["REST APIs", "Mercado Pago", "Webhooks", "envia.com", "AI APIs (LLM)", "PostgreSQL", "SQL"] },
      { label: "AI-native workflow", ai: true, desc: "I use AI to ship faster, reviewing and testing every output.", items: ["Claude Code", "Cursor", "GitHub Copilot"] },
      { label: "Deploy & production", desc: "I ship and maintain stable apps with thousands of real users.", items: ["Docker", "Cloudflare", "Cloudflare Workers", "Linux", "Git", "VPS"] }
    ],
    about: (
      <>
        <p className="mb-4">
          My name is Mario Nicolas, but everyone calls me <span className="font-semibold">Nico</span>.
          I started programming more than 3 years ago, when I discovered I could solve real problems with lines of code.
          Today I'm a Full Stack Developer and co-founder of <span className="font-semibold">DoctaInnova</span>,
          where I build my own products like <span className="font-semibold">Tiendoo</span> and <span className="font-semibold">GymAr</span>.
        </p>
        <p className="mb-4">
          I work <span className="font-semibold">AI-native</span>: I use Claude Code and Cursor every day to ship faster,
          always reviewing and testing what I generate. My strength is end-to-end web development —
          <span className="font-semibold"> React, TypeScript, Next.js and Angular</span> on the frontend, <span className="font-semibold">Node.js and PHP/Laravel</span> on the backend, with <span className="font-semibold">PostgreSQL/SQL</span> as the data layer —
          focused on REST APIs and integrations (payments, logistics, AI). I currently maintain a B2B e-commerce in production serving <span className="font-semibold">~5,200 clients</span> and <span className="font-semibold">~6,500 orders/month</span>.
        </p>
        <p>
          Beyond the screen, I'm a fan of the <span className="font-semibold">gym</span> and <span className="font-semibold">traveling</span>: they're how I clear my head and come back to code with more energy.
          I believe technology exists to solve real problems and make life simpler for people and businesses.
          My goal is to keep building products that add value and that I enjoy maintaining and growing.
        </p>
      </>
    ),
    experience: [
      {
        period: "2026 — Present",
        desc: "Co-founded development studio. I build my own SaaS and e-commerce products (Tiendoo, GymAr) end to end, integrating payments, logistics and AI assistants. AI-native workflow with Claude Code and Cursor."
      },
      {
        period: "2023 — Present",
        desc: "I develop and maintain management systems and e-commerce platforms, including Coronel Mayorista, a B2B wholesale e-commerce. REST API design, integrations (payments, logistics) and stable production deployments.",
        metric: "~5,200 clients · ~6,500 orders/month in production"
      }
    ],
    projects: [
      { desc: "E-commerce platform for SMBs with an AI sales assistant that sells 24/7, Mercado Pago payments and integrated shipping via envia.com.", contribution: "Built the AI sales assistant (LLM API), integrated Mercado Pago via webhooks and shipping through envia.com, and built the REST API." },
      { desc: "SaaS management software for gyms: member administration, fees, access control and metrics. Installable PWA, with per-route SEO injection via Cloudflare Workers.", contribution: "Built the SaaS end to end in React + TypeScript over PHP, the installable PWA, and per-route SEO injection with Cloudflare Workers." },
      { desc: "B2B wholesale e-commerce serving ~5,200 clients and ~6,500 orders/month: massive catalog, wholesale orders and logistics. REST API in PHP/Laravel + Angular.", contribution: "Optimized cart retrieval in the PHP API (orders with many items), built the logistics module (Andreani) and custom Angular components." }
    ],
    contributionLabel: "My contribution",
    contactTitle: "Let's build something?",
    contactText: "I'm open to Full Stack / Software Engineer roles — on-site in Córdoba, hybrid or remote (and open to relocation). If my profile fits, let's talk.",
    contactEmailCta: "Email me",
    footerRole: "Full Stack Developer · AI-native"
  }
};

// --- COMPONENTES ---

const Badge = ({ children, isDark }) => {
  const styleClass = TAG_COLORS[children] || TAG_COLORS["default"];

  if (isDark) {
    return (
      <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium mr-2 mb-2 border hover:brightness-110 transition-all cursor-default bg-slate-800 border-slate-700 text-slate-300">
        {children}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium mr-2 mb-2 border hover:brightness-95 transition-all cursor-default ${styleClass}`}>
      {children}
    </span>
  );
};

const Card = ({ children, className = "", isDark }) => (
  <div className={`rounded-3xl p-6 transition-all duration-300 ${
    isDark
      ? 'bg-[#171717] border border-slate-800 text-slate-300 shadow-none'
      : 'bg-white border border-slate-200/60 shadow-sm text-slate-600 hover:shadow-md'
  } ${className}`}>
    {children}
  </div>
);

// Logo con fallback a ícono si la imagen no carga
const LogoBox = ({ logoUrl, icon: Icon, iconColor = "", logoBg = "bg-white", logoPadding = "", logoFit = "object-contain", alt = "", isDark, rounded = "rounded-2xl" }) => {
  const [err, setErr] = useState(false);
  const border = isDark ? 'border-slate-700' : 'border-slate-100';

  if (logoUrl && !err) {
    return (
      <div className={`w-14 h-14 ${rounded} border flex items-center justify-center shadow-sm overflow-hidden ${border} ${logoBg} ${logoPadding}`}>
        <img src={logoUrl} alt={alt} onError={() => setErr(true)} className={`w-full h-full ${logoFit}`} />
      </div>
    );
  }

  const FallbackIcon = Icon || Layers;
  return (
    <div className={`w-14 h-14 ${rounded} border flex items-center justify-center shadow-sm ${border} ${isDark ? 'bg-slate-800' : 'bg-white'}`}>
      <FallbackIcon className={`w-7 h-7 ${iconColor || (isDark ? 'text-slate-300' : 'text-slate-500')}`} />
    </div>
  );
};

const SocialButton = ({ icon: Icon, href, label, hoverColorClass, iconClassName = "", isDark }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className={`group flex items-center justify-center w-12 h-12 rounded-2xl border transition-all duration-300 ${
      isDark
        ? 'bg-[#171717] border-slate-800 text-slate-400 hover:bg-white hover:text-black hover:border-white'
        : `bg-white border-slate-200 text-slate-600 ${hoverColorClass}`
    }`}
    aria-label={label}
  >
    {Icon === WhatsappIcon ? (
      <Icon size={20} className={`transition-colors ${isDark ? 'group-hover:text-black' : 'group-hover:text-white'} ${iconClassName}`} />
    ) : (
      <Icon className={`w-5 h-5 transition-colors ${isDark ? 'group-hover:text-black' : 'group-hover:text-white'} ${iconClassName}`} />
    )}
  </a>
);

// Foto de perfil con fallback a iniciales
const Avatar = ({ isDark }) => {
  const [err, setErr] = useState(false);
  return (
    <div className="shrink-0">
      <div className={`w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden shadow-lg ${isDark ? 'ring-2 ring-slate-700' : 'ring-2 ring-white shadow-slate-300/60'}`}>
        {!err ? (
          <img src="/perfil.jpg" alt="Mario Nicolas Piva" onError={() => setErr(true)} className="w-full h-full object-cover" />
        ) : (
          <div className={`w-full h-full flex items-center justify-center text-2xl font-bold ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-500'}`}>NP</div>
        )}
      </div>
    </div>
  );
};

// --- NAVBAR FLOTANTE CON TEMA + IDIOMA ---
const Navbar = ({ isDark, toggleTheme, lang, toggleLang, navItems }) => (
  <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-auto max-w-[95vw]">
    <div className={`flex items-center flex-nowrap justify-center gap-0.5 sm:gap-2 px-2 py-2 sm:px-5 sm:py-3 backdrop-blur-xl border shadow-lg rounded-full transition-all duration-300 ${
      isDark
        ? 'bg-slate-900/70 border-slate-800/50 shadow-slate-900/50'
        : 'bg-white/50 border-white/40 shadow-slate-200/40 ring-1 ring-slate-200/50'
    }`}>
      {navItems.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className={`px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all whitespace-nowrap ${
            isDark
              ? 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
          }`}
        >
          {item.label}
        </a>
      ))}

      <div className={`w-px h-4 mx-0.5 sm:mx-1 ${isDark ? 'bg-slate-700' : 'bg-slate-300'}`}></div>

      {/* TOGGLE DE IDIOMA */}
      <button
        onClick={toggleLang}
        className={`px-2 py-1 rounded-full text-xs font-bold tracking-wide transition-all duration-300 ${
          isDark
            ? 'text-slate-300 hover:text-white hover:bg-slate-800/50'
            : 'text-slate-500 hover:text-blue-600 hover:bg-blue-50/50'
        }`}
        aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}
      >
        {lang === 'es' ? 'EN' : 'ES'}
      </button>

      {/* TOGGLE DE TEMA */}
      <button
        onClick={toggleTheme}
        className={`p-1.5 sm:p-2 rounded-full transition-all duration-300 ${
          isDark
            ? 'text-white hover:bg-slate-800/50'
            : 'text-slate-500 hover:text-amber-500 hover:bg-amber-50/50'
        }`}
        aria-label="Toggle theme"
      >
        {isDark ? <Moon size={16} className="sm:w-[18px] sm:h-[18px]" fill="currentColor" /> : <Sun size={16} className="sm:w-[18px] sm:h-[18px]" />}
      </button>
    </div>
  </nav>
);

export default function App() {
  // --- TEMA (con persistencia + preferencia del sistema) ---
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // --- IDIOMA (con persistencia + idioma del navegador) ---
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'es';
    const saved = localStorage.getItem('lang');
    if (saved === 'es' || saved === 'en') return saved;
    return (navigator.language || 'es').toLowerCase().startsWith('en') ? 'en' : 'es';
  });

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('lang', lang);
    if (typeof document !== 'undefined') document.documentElement.lang = lang;
  }, [lang]);

  const toggleTheme = () => setIsDark(v => !v);
  const toggleLang = () => setLang(v => (v === 'es' ? 'en' : 'es'));

  const t = CONTENT[lang];

  return (
    <div className={`relative min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900 pb-20 pt-20 transition-colors duration-300 ${
      isDark ? 'bg-[#0a0a0a] text-slate-100' : 'bg-[#F5F5F7] text-slate-900'
    }`}>

      {/* GLOW DE FONDO SUTIL */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden -z-0">
        <div className={`absolute left-1/2 -translate-x-1/2 -top-40 w-[720px] h-[420px] rounded-full blur-3xl ${
          isDark ? 'bg-blue-600/10' : 'bg-blue-400/20'
        }`}></div>
      </div>

      {/* NAVBAR */}
      <Navbar isDark={isDark} toggleTheme={toggleTheme} lang={lang} toggleLang={toggleLang} navItems={t.nav} />

      <div className="relative z-10">
        {/* HEADER / HERO */}
        <div id="hero" className="max-w-4xl mx-auto px-6 pt-12 pb-12 scroll-mt-32">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-5">
              <Avatar isDark={isDark} />
              <div>
                <h1 className={`text-4xl md:text-5xl font-bold tracking-tight mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {DATA.name}
                </h1>

                {/* ROL + BADGE DE DISPONIBILIDAD */}
                <div className="flex flex-wrap items-center gap-3 mb-2 md:mb-0">
                  <p className={`text-xl font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{DATA.role}</p>

                  <a
                    href={DATA.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border transition-colors cursor-pointer hover:shadow-sm ${
                      isDark
                        ? 'bg-emerald-900/30 text-emerald-400 border-emerald-800 hover:bg-emerald-900/50'
                        : 'bg-emerald-100/80 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    {t.availability}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <SocialButton icon={Github} href={DATA.social.github} label="GitHub" hoverColorClass="hover:bg-black hover:border-black" isDark={isDark} />
              <SocialButton icon={Linkedin} href={DATA.social.linkedin} label="LinkedIn" hoverColorClass="hover:bg-[#0077b5] hover:border-[#0077b5]" isDark={isDark} />
              <SocialButton icon={Mail} href={DATA.social.email} label="Email" hoverColorClass="hover:bg-[#EA4335] hover:border-[#EA4335]" isDark={isDark} />
              <SocialButton icon={WhatsappIcon} href={DATA.social.whatsapp} label="WhatsApp" hoverColorClass="hover:bg-[#25D366] hover:border-[#25D366]" isDark={isDark} />
            </div>
          </div>
          <p className={`text-lg leading-relaxed max-w-2xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {t.bio}
          </p>

          {/* CORE STACK LINE */}
          <p className={`mt-4 text-sm font-medium tracking-tight ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            {DATA.coreStack}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="#projects"
              className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                isDark
                  ? 'bg-white text-black hover:bg-slate-200'
                  : 'bg-slate-900 text-white hover:bg-slate-700 shadow-sm'
              }`}
            >
              {t.ctaProjects}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold border transition-all duration-300 ${
                isDark
                  ? 'bg-transparent text-slate-200 border-slate-700 hover:border-slate-500 hover:bg-slate-800/40'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-sm'
              }`}
            >
              {t.ctaContact}
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-3 mt-8 max-w-2xl">
            {t.stats.map((s, i) => (
              <div key={i} className={`rounded-2xl px-4 py-3 border text-center ${
                isDark ? 'bg-[#171717] border-slate-800' : 'bg-white border-slate-200/60 shadow-sm'
              }`}>
                <div className={`text-lg md:text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{s.value}</div>
                <div className={`text-[11px] md:text-xs mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 space-y-8">

          {/* EXPERIENCIA */}
          <section id="experience" className="scroll-mt-32">
            <h2 className={`text-sm font-bold uppercase tracking-wider mb-6 ml-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{t.sectionExperience}</h2>
            <div className="space-y-4">
              {DATA.experience.map((job, i) => (
                <Card key={i} className="group cursor-default relative overflow-hidden" isDark={isDark}>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                    <div className="flex gap-4">
                      {/* LOGO DE LA EMPRESA */}
                      <a href={job.link} target="_blank" rel="noreferrer" className="shrink-0 transition-transform hover:scale-105">
                        <LogoBox
                          logoUrl={job.logoUrl}
                          icon={job.icon}
                          iconColor={job.iconColor}
                          logoBg={job.logoBg}
                          logoPadding={job.logoPadding}
                          logoFit={job.logoFit}
                          alt={`${job.company} logo`}
                          isDark={isDark}
                        />
                      </a>

                      <div>
                        <h3 className={`text-lg font-bold group-hover:text-blue-500 transition-colors flex items-center gap-2 ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                          <a href={job.link} target="_blank" rel="noreferrer">{job.company}</a>
                          <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-500" />
                        </h3>
                        <p className={isDark ? 'text-slate-400' : 'text-slate-500 font-medium'}>{job.role}</p>
                      </div>
                    </div>
                    <span className={`text-sm font-medium px-3 py-1 rounded-full border self-start whitespace-nowrap ${
                      isDark ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-slate-100 text-slate-500 border-slate-200'
                    }`}>
                      {t.experience[i]?.period}
                    </span>
                  </div>
                  <p className={`leading-relaxed mb-4 text-sm md:text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {t.experience[i]?.desc}
                  </p>
                  {t.experience[i]?.metric && (
                    <div className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 mb-5 text-sm font-semibold border ${
                      isDark ? 'bg-blue-950/40 text-blue-300 border-blue-900/60' : 'bg-blue-50 text-blue-700 border-blue-100'
                    }`}>
                      <TrendingUp size={16} className="shrink-0" />
                      {t.experience[i].metric}
                    </div>
                  )}
                  <div className="flex flex-wrap pt-1">
                    {job.tags.map(tag => <Badge key={tag} isDark={isDark}>{tag}</Badge>)}
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* STACK / SKILLS */}
          <section id="stack" className="scroll-mt-32">
            <h2 className={`text-sm font-bold uppercase tracking-wider mb-6 ml-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{t.sectionStack}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.skills.map((group, i) => (
                <Card
                  key={i}
                  isDark={isDark}
                  className={group.accent ? `sm:col-span-2 ring-1 ${isDark ? 'ring-blue-500/30' : 'ring-blue-500/20'}` : ''}
                >
                  <h3 className={`text-base font-bold flex items-center gap-2 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                    {group.accent && <Layers size={16} className="text-blue-500" />}
                    {group.ai && <Sparkles size={16} className="text-purple-500" />}
                    {group.label}
                  </h3>
                  {group.desc && (
                    <p className={`text-sm leading-relaxed mt-1.5 mb-3.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {group.desc}
                    </p>
                  )}
                  <div className="flex flex-wrap">
                    {group.items.map(tag => <Badge key={tag} isDark={isDark}>{tag}</Badge>)}
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* PROYECTOS */}
          <section id="projects" className="scroll-mt-32">
            <h2 className={`text-sm font-bold uppercase tracking-wider mb-6 ml-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{t.sectionProjects}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DATA.projects.map((project, i) => (
                <a key={i} href={project.link} target="_blank" rel="noreferrer" className="block group">
                  <Card className="h-full hover:-translate-y-1 hover:shadow-lg transition-all duration-300" isDark={isDark}>
                    {/* LOGO O ÍCONO */}
                    <div className="mb-4">
                      <LogoBox
                        logoUrl={project.logoUrl}
                        icon={project.icon}
                        iconColor={project.iconColor}
                        logoBg={project.logoBg}
                        logoPadding={project.logoPadding}
                        logoFit={project.logoFit}
                        alt={project.title}
                        isDark={isDark}
                        rounded="rounded-xl"
                      />
                    </div>

                    <h3 className={`text-lg font-bold mb-2 flex items-center gap-2 ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                      {project.title}
                      <ArrowUpRight size={16} className={`transition-colors ${isDark ? 'text-slate-500 group-hover:text-slate-300' : 'text-slate-300 group-hover:text-slate-900'}`} />
                    </h3>
                    <div className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {t.projects[i]?.desc}
                    </div>
                    {t.projects[i]?.contribution && (
                      <div className={`mt-3 pt-3 border-t text-sm leading-relaxed ${isDark ? 'border-slate-800 text-slate-300' : 'border-slate-100 text-slate-600'}`}>
                        <span className={`font-semibold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{t.contributionLabel}: </span>
                        {t.projects[i].contribution}
                      </div>
                    )}
                    {project.tags && (
                      <div className="flex flex-wrap mt-4">
                        {project.tags.map(tag => <Badge key={tag} isDark={isDark}>{tag}</Badge>)}
                      </div>
                    )}
                  </Card>
                </a>
              ))}
            </div>
          </section>

          {/* SOBRE MÍ */}
          <section id="about" className="scroll-mt-32 mb-12">
            <div className={`rounded-3xl p-8 border shadow-sm transition-all duration-300 ${
              isDark
                ? 'bg-[#171717] border-slate-800'
                : 'bg-white border-slate-200/60'
            }`}>
               <h2 className={`text-xl font-bold mb-6 flex items-center gap-2 ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'}`}>
                    <User size={18} />
                  </span>
                  {t.sectionAbout}
               </h2>
               <div className={`leading-relaxed text-base md:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {t.about}
               </div>
            </div>
          </section>

          {/* CONTACTO */}
          <section id="contact" className="scroll-mt-32">
            <div className={`relative overflow-hidden rounded-3xl p-8 md:p-12 border text-center transition-all duration-300 ${
              isDark ? 'bg-[#171717] border-slate-800' : 'bg-white border-slate-200/60 shadow-sm'
            }`}>
              <div className={`pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[420px] h-[240px] rounded-full blur-3xl ${
                isDark ? 'bg-blue-600/10' : 'bg-blue-400/15'
              }`}></div>

              <div className="relative">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border mb-5 ${
                  isDark ? 'bg-emerald-900/30 text-emerald-400 border-emerald-800' : 'bg-emerald-100/80 text-emerald-700 border-emerald-200'
                }`}>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  {t.availability}
                </span>

                <h2 className={`text-2xl md:text-3xl font-bold tracking-tight mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {t.contactTitle}
                </h2>
                <p className={`max-w-xl mx-auto leading-relaxed mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {t.contactText}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={DATA.social.email}
                    className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                      isDark ? 'bg-white text-black hover:bg-slate-200' : 'bg-slate-900 text-white hover:bg-slate-700 shadow-sm'
                    }`}
                  >
                    <Mail size={18} />
                    {t.contactEmailCta}
                  </a>
                  <SocialButton icon={Linkedin} href={DATA.social.linkedin} label="LinkedIn" hoverColorClass="hover:bg-[#0077b5] hover:border-[#0077b5]" isDark={isDark} />
                  <SocialButton icon={Github} href={DATA.social.github} label="GitHub" hoverColorClass="hover:bg-black hover:border-black" isDark={isDark} />
                  <SocialButton icon={WhatsappIcon} href={DATA.social.whatsapp} label="WhatsApp" hoverColorClass="hover:bg-[#25D366] hover:border-[#25D366]" isDark={isDark} />
                </div>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className={`pt-8 pb-1 border-t text-center text-sm ${isDark ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-400'}`}>
            <p>© {new Date().getFullYear()} Mario Nicolas Piva · {t.footerRole}</p>
          </footer>

        </div>
      </div>
    </div>
  );
}
