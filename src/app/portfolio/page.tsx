"use client";
import Navbar from "@/common/Navbar";
import Footer from "@/components/Footer";
import { GoodsCta, PageCover } from "@/components/goods";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Asterisk, Bell, Check, ExternalLink, LayoutGrid, Star, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import "./portfolio.css";

// 1. Redefined Interface with rich graphical metadata
interface Portfolio {
  id: number;
  name: string;
  img: string;
  brand: string;
  category?: string;
  rating?: number;
  year?: string;
  description?: string;
  link: string;
  metrics?: { label: string; value: string; graphData?: number[] };
  techStack?: string[];
  scope?: string[];
  seoValue?: number;
  colors?: string[]; // Color palettes for design koncepts
}

// 2. Updated data with rich metadata
const PortfolioData: Portfolio[] = [
  {
    id: 1,
    name: "Vorne Perfmes",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742446/Artboard_4_tduabx.jpg",
    brand: "Vorne",
    category: "Shopify Store",
    rating: 5.0,
    year: "2025",
    description:
      "A premium Shopify store for luxury perfumes, featuring an elegant layout, smooth navigation, and a refined shopping experience.",
    link: "https://vorne.in",
    metrics: {
      label: "Sales Conversion Growth",
      value: "+340% Boost",
      graphData: [10, 25, 45, 30, 65, 80, 120],
    },
    techStack: [
      "Shopify Liquid",
      "Tailwind CSS",
      "JavaScript",
      "Framer Motion",
    ],
    scope: [
      "Custom Storefront Redesign",
      "Checkout Funnel Audit",
      "Page Speed Optimisation",
    ],
  },
  {
    id: 2,
    name: "Kerala Secrets",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1783767087/Artboard_4_pdockh.jpg",
    brand: "Kerala Secrets",
    category: "Shopify Store",
    rating: 4.9,
    year: "2025",
    description:
      "A beauty and wellness Shopify store inspired by traditional Kerala formulations, designed with warm visuals and a clean product-focused UI.",
    link: "https://keralasecrets.com",
    metrics: {
      label: "ROAS Multiplier",
      value: "4.2x ROAS",
      graphData: [12, 18, 26, 42, 35, 48, 62],
    },
    techStack: ["Shopify OS 2.0", "Tailwind CSS", "Alpine.js"],
    scope: [
      "Theme Refactoring",
      "Responsive Navigation Layout",
      "Product Page CRO",
    ],
  },
  {
    id: 3,
    name: "Fitleasure",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1783767215/bambbo_made_ldsy1a.jpg",
    brand: "Fitleasure",
    category: "Shopify Store",
    rating: 5.0,
    year: "2025",
    description:
      "A modern and energetic Shopify store for an activewear brand, built with bold visuals, sleek UI, and a performance-driven shopping flow.",
    link: "https://fitleasure.com",
    metrics: {
      label: "Average Order Value Boost",
      value: "+28% AOV",
      graphData: [20, 24, 30, 28, 35, 38, 45],
    },
    techStack: ["React", "Shopify API", "Framer Motion", "Tailwind CSS"],
    scope: [
      "Headless Commerce Architecture",
      "Cart Upsell Integration",
      "Dynamic Animations",
    ],
  },
  {
    id: 4,
    name: "Asian Bond",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1772107284/Asian_Bond_Creative_01_ggd4bl.jpg",
    brand: "AsianBond",
    category: "Web App",
    rating: 4.8,
    year: "2025",
    description:
      "A construction materials web app built with a professional layout, offering product clarity, durability-focused details, and a smooth browsing experience for industrial buyers.",
    link: "https://www.asianbond.in/",
    metrics: {
      label: "Client Inquiries",
      value: "+180% Leads",
      graphData: [8, 14, 20, 28, 32, 45, 56],
    },
    techStack: ["Next.js", "Node.js", "MongoDB", "Express"],
    scope: [
      "Custom Database Architecture",
      "Lead Capturing Forms",
      "Responsive B2B Portal",
    ],
  },
  {
    id: 5,
    name: "The Inkboy",
    img: "/images/inkboy.png",
    brand: "Ink Boy",
    category: "SEO Optimization",
    rating: 4.9,
    year: "2024",
    description:
      "A Tattoo studio website optimized for search engines to attract local clients.",
    link: "https://theinkboy.com",
    seoValue: 97,
    techStack: ["WordPress", "RankMath Pro", "Cloudflare CDN"],
    scope: [
      "Local SEO Schema Setup",
      "Keyword Mapping Analysis",
      "Site Loading Speed optimization",
    ],
  },
  {
    id: 6,
    name: "Jobzshala",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1783767281/story02_zkh2xf.jpg",
    brand: "Jobzshala",
    category: "SEO Optimization",
    rating: 5.0,
    year: "2025",
    description:
      "A job portal website optimized for SEO to connect job seekers with employers.",
    link: "https://jobzshala.com/",
    seoValue: 99,
    techStack: ["Next.js", "JSON-LD Schema", "Yoast SEO", "Vercel"],
    scope: [
      "Technical Sitemap Restructure",
      "Domain Authority Expansion",
      "Meta Tag Optimisation Pipeline",
    ],
  },
  {
    id: 7,
    name: "TurfTown",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1783767364/Screenshot_2026-07-11_at_16-25-58_Instagram_hovtos.png",
    brand: "TurfTown",
    category: "Web App",
    rating: 5.0,
    year: "2024",
    description:
      "A modern sports community web app designed to help users discover nearby games, venues, coaches, and tournaments with a smooth, fast, and intuitive experience.",
    link: "https://turftown.in/",
    metrics: {
      label: "User Engagement Rate",
      value: "+310% Retention",
      graphData: [40, 52, 60, 68, 79, 90, 110],
    },
    techStack: ["React Native", "Next.js API", "PostgreSQL", "Socket.io"],
    scope: [
      "Real-time Booking Algorithm",
      "Interactive Stadium Map",
      "Push Alert Integration Flow",
    ],
  },
  {
    id: 8,
    name: "Unbound",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1783767422/Artboard_10_Uploaded_yhzagc.jpg",
    brand: "Unbound",
    category: "Shopify Store",
    rating: 4.8,
    year: "2025",
    description:
      "A sleek and premium Shopify store built for a modest fashion brand, offering a refined shopping experience with clean product displays, minimal UI, and seamless navigation.",
    link: "https://unbound.ae/",
    metrics: {
      label: "Checkout Funnel Dropoffs",
      value: "-34% Reduction",
      graphData: [50, 42, 38, 30, 26, 20, 15],
    },
    techStack: ["Shopify OS 2.0", "Tailwind CSS", "JavaScript"],
    scope: [
      "Custom One-page Checkout layout",
      "Mega Menu Development",
      "SEO Optimisation",
    ],
  },
  {
    id: 9,
    name: "Tisarealtors",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1783767510/tisa_ad_2_hipdrv.jpg",
    brand: "Tisarealtors",
    category: "Web App",
    rating: 4.8,
    year: "2024",
    description:
      "A professional real estate web platform designed to help users discover premium Dubai properties with advanced search filters, polished UI, and a smooth user experience.",
    link: "https://tisarealtors.com/",
    metrics: {
      label: "Property Lead Conversions",
      value: "2.4x Inquiries",
      graphData: [15, 20, 25, 22, 28, 35, 42],
    },
    techStack: ["Next.js", "Algolia Search", "GraphQL", "Tailwind CSS"],
    scope: [
      "High-speed Advanced Filter search",
      "Interactive Map Cluster pinning",
      "Dubai CRM Sync pipeline",
    ],
  },
  {
    id: 10,
    name: "Eldita",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1783767566/Screenshot_2026-07-11_at_16-29-20_Instagram_bvfsvu.png",
    brand: "Eldita",
    category: "Shopify Store",
    rating: 4.5,
    year: "2024",
    description:
      "A modern Shopify store built for premium baby furniture, offering a clean layout, elegant product presentation, and a smooth shopping experience tailored for parents.",
    link: "https://eldita.com.au/",
    metrics: {
      label: "Site Speed Index",
      value: "95/100 Mobile",
      graphData: [60, 70, 75, 82, 88, 92, 95],
    },
    techStack: ["Shopify Custom Theme", "Sass", "JavaScript"],
    scope: [
      "Mobile UI/UX Refinement",
      "Product Configurator Tool",
      "Conversion Optimisation",
    ],
  },
  {
    id: 11,
    name: "Stokke",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1783767614/Screenshot_2026-07-11_at_16-30-10_Instagram_bh16mu.png",
    brand: "Stokke",
    category: "Shopify Store",
    rating: 4.7,
    year: "2024",
    description:
      "A sleek and high-conversion Shopify store designed for premium baby products, featuring minimal UI, intuitive navigation, and a seamless buying journey for modern families.",
    link: "https://stokkeshop.com.au/",
    metrics: {
      label: "Average User Session Duration",
      value: "+40% Time",
      graphData: [100, 115, 120, 130, 125, 138, 140],
    },
    techStack: ["Shopify Liquid", "Tailwind CSS", "JavaScript"],
    scope: [
      "Custom Product Matrix Grid",
      "Cart Optimization",
      "Checkout localization",
    ],
  },
  {
    id: 12,
    name: "Cocoa Creme",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1783767667/Screenshot_2026-07-11_at_16-31-02_Instagram_iklgoj.png",
    brand: "Cocoa Creme",
    category: "SEO Optimization",
    rating: 4.8,
    year: "2024",
    description:
      "A visually rich restaurant web app crafted to showcase fine dining with elegance. Smooth navigation, immersive visuals, and a premium design that elevates the culinary brand experience.",
    link: "https://cocoaandcreme.in/",
    seoValue: 96,
    techStack: ["Next.js", "Yoast SEO", "Sass"],
    scope: [
      "Local Citation Syncing",
      "Responsive Gallery optimization",
      "Schema.org structured data setup",
    ],
  },
  {
    id: 13,
    name: "Marriott Bonvoy",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1783767744/Screenshot_2026-07-11_at_16-32-19_Instagram_q5dgod.png",
    brand: "Marriott Bonvoy",
    category: "SEO Optimization",
    rating: 4.8,
    year: "2024",
    description:
      "A polished and high-performance hotel booking platform delivering a seamless user journey, intuitive search, and world-class UI to match the luxury of the Marriott brand.",
    link: "https://www.marriott.com/",
    seoValue: 95,
    techStack: ["React", "Custom JSON-LD schema", "Edge Cache CDN"],
    scope: [
      "Internationalization SEO tags",
      "Core Web Vitals Audit",
      "Dynamic landing page index mapping",
    ],
  },
  {
    id: 14,
    name: "Mathsya",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1783767804/Screenshot_2026-07-11_at_16-33-19_Instagram_aandqg.png",
    brand: "Mathsya",
    category: "SEO Optimization",
    rating: 4.9,
    year: "2024",
    description:
      "A refined restaurant website designed to highlight signature dishes, authentic flavors, and a heritage dining experience — all wrapped in a clean, modern, and user-friendly interface.",
    link: "https://www.mathsya.co.in/",
    seoValue: 98,
    techStack: ["WordPress", "SEO schema markup", "WebP converter assets"],
    scope: [
      "Google Map Pack Indexing",
      "Menu keyword mapping",
      "Lighthouse Core speed optimization",
    ],
  },
  {
    id: 16,
    name: "Off Sinners",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1783767902/Screenshot_2026-07-11_at_16-34-56_Instagram_oy7zyv.png",
    brand: "Off Sinners",
    category: "Shopify Store",
    rating: 4.8,
    year: "2025",
    description:
      "A warm, trust-building Shopify store for streetwear clothing. Clean product pages, simple navigation, and a natural color palette designed to inspire confident purchases.",
    link: "https://offsinners.com/",
    metrics: {
      label: "Cart Add Rate",
      value: "+45% Growth",
      graphData: [5, 8, 12, 11, 15, 18, 22],
    },
    techStack: ["Shopify OS 2.0", "Tailwind CSS", "JavaScript"],
    scope: [
      "Grid Layout redesign",
      "Dynamic color filters",
      "Speed-optimised checkout flows",
    ],
  },
  {
    id: 17,
    name: "NOHO",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742456/mashala-mint-Recovered_01_tryexq.jpg",
    brand: "NOHO",
    category: "Designs",
    rating: 4.8,
    year: "2025",
    description:
      "Design concepts for a potato chips brand packaging, highlighting flavor details.",
    link: "",
    colors: ["#146a3b", "#e4aa0e", "#d8271e"],
    techStack: ["Adobe Illustrator", "Photoshop", "Cinema 4D"],
    scope: [
      "Visual Branding Direction",
      "3D Product Mockup rendering",
      "Packaging Graphics Layout",
    ],
  },
  {
    id: 18,
    name: "Kbiyara Crest",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742453/opening_soon_lfxq6d.jpg",
    brand: "Kbiyara Crest",
    category: "Designs",
    rating: 4.8,
    year: "2025",
    description:
      "Graphic design layout and advertising concepts for Kbiyara Crest hotel brand.",
    link: "",
    colors: ["#2d3142", "#d8b4f8", "#ffffff"],
    techStack: ["Adobe InDesign", "Photoshop", "Figma"],
    scope: [
      "Brand Guidelines manual",
      "Social Media Graphics",
      "Print Collaterals development",
    ],
  },
  {
    id: 19,
    name: "Vorne",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742459/Artboard_6_gsuowj.jpg",
    brand: "Vorne",
    category: "Designs",
    rating: 5,
    year: "2025",
    description:
      "Minimalist visual identity design and product assets for Vorne perfume bottle label.",
    link: "",
    colors: ["#000000", "#c29d38", "#efeff3"],
    techStack: ["Figma", "Illustrator", "Dimension"],
    scope: [
      "Luxury Brand Identity",
      "Bottle Decal Graphics",
      "Visual Tone guide book",
    ],
  },
  {
    id: 20,
    name: "Vorne Studio",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742446/Artboard_4_tduabx.jpg",
    brand: "Vorne Studio",
    category: "Designs",
    rating: 4.9,
    year: "2025",
    description:
      "Design concept presentation boards for perfume marketing advertisements.",
    link: "",
    colors: ["#5d4b3b", "#dfcaae", "#2c2c2a"],
    techStack: ["Photoshop", "Lightroom", "Illustrator"],
    scope: [
      "Ad Campaign concepts",
      "Commercial Photography retouching",
      "Social grid asset design",
    ],
  },
  {
    id: 21,
    name: "Fitleasure Layout",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742444/Artboard_11_jcul0c.jpg",
    brand: "Fitleasure",
    category: "Designs",
    rating: 4.9,
    year: "2025",
    description:
      "Dynamic typographic and activewear brand assets showcase design layouts.",
    link: "",
    colors: ["#df3b57", "#241f20", "#f2f2f2"],
    techStack: ["Figma", "Illustrator"],
    scope: [
      "Activewear Graphic design",
      "Typography hierarchy mapping",
      "Grid structure layouts",
    ],
  },
  {
    id: 22,
    name: "Jobzshala Graphics",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742450/4_vaas4n.jpg",
    brand: "Jobzshala",
    category: "Designs",
    rating: 4.9,
    year: "2025",
    description:
      "High-engagement infographics and layout designs showing job seeker insights.",
    link: "",
    colors: ["#0c5adb", "#2dce89", "#ffffff"],
    techStack: ["Adobe Illustrator", "Figma"],
    scope: [
      "Dashboard Data Visualisation",
      "Iconography library creation",
      "Social media template kits",
    ],
  },
  {
    id: 23,
    name: "NOHO peri-peri",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742424/PERI-PERI_03_skqmhl.jpg",
    brand: "NOHO",
    category: "Designs",
    rating: 4.9,
    year: "2025",
    description:
      "Packaging graphics and flavor illustration layouts for NOHO chips brand.",
    link: "",
    colors: ["#c5161c", "#ffd100", "#161616"],
    techStack: ["Adobe Illustrator", "Cinema 4D Rendering"],
    scope: [
      "Flavor Visual Asset system",
      "Product Packaging layout",
      "Retail display layouts",
    ],
  },
  {
    id: 24,
    name: "Dream Holiday Hub",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742432/Artboard_1_dqnkvi.jpg",
    brand: "Dream Holiday Hub",
    category: "Designs",
    rating: 4.9,
    year: "2025",
    description:
      "Marketing graphic layouts and layout concept designs for Dream Holiday Hub travel company.",
    link: "",
    colors: ["#03a9f4", "#e91e63", "#ffffff"],
    techStack: ["Photoshop", "Lightroom", "Figma"],
    scope: [
      "Travel Advertisement assets",
      "Visual color grading",
      "Typography design guidelines",
    ],
  },
  {
    id: 25,
    name: "Elite Taxi",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742438/3_am_vujm9j.jpg",
    brand: "Elite Taxi",
    category: "Designs",
    rating: 4.9,
    year: "2025",
    description:
      "Typography layout and modern mobile app visual styles for taxi brand.",
    link: "",
    colors: ["#ffd60a", "#000000", "#f8f9fa"],
    techStack: ["Figma", "Illustrator"],
    scope: [
      "App Interface layouts",
      "Brand typography selection",
      "Marketing banner guidelines",
    ],
  },
  {
    id: 26,
    name: "Livin Buddy",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742435/Found_the_perfect_space_kcm0fy.jpg",
    brand: "Livin Buddy",
    category: "Designs",
    rating: 4.9,
    year: "2025",
    description:
      "Minimal UI mockup assets and graphic illustrations for room-mate app onboarding screens.",
    link: "",
    colors: ["#8b5cf6", "#f43f5e", "#ffffff"],
    techStack: ["Figma", "Adobe Illustrator"],
    scope: [
      "App User Interface Guidelines",
      "Onboarding Illustration system",
      "Icon mapping sets",
    ],
  },
  {
    id: 27,
    name: "Dream Holiday",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742429/Artboard_4_1_mt0xca.jpg",
    brand: "Dream Holiday Hub",
    category: "Designs",
    rating: 4.9,
    year: "2025",
    description:
      "Widescreen poster banners and marketing designs for luxury island travel deals.",
    link: "",
    colors: ["#00a8cc", "#ffffff", "#27496d"],
    techStack: ["Photoshop", "Illustrator"],
    scope: [
      "Poster layout composition",
      "Color temperature enhancement",
      "Social header kit layout",
    ],
  },
  {
    id: 29,
    name: "Fitleasure Blue",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742441/blue1_hlzxz0.jpg",
    brand: "Fitleasure",
    category: "Designs",
    rating: 4.9,
    year: "2025",
    description:
      "Product layout grids and catalog designs for activewear fitness apparel.",
    link: "",
    colors: ["#1d4ed8", "#1e293b", "#ffffff"],
    techStack: ["Adobe InDesign", "Photoshop"],
    scope: [
      "Seasonal Product Catalog layouts",
      "Image layout framing",
      "Typographic catalog style rules",
    ],
  },
  {
    id: 30,
    name: "NOHO package",
    img: "https://res.cloudinary.com/dbtmhiwij/image/upload/v1766742426/PERI-PERI_02_tajyxr.jpg",
    brand: "NOHO",
    category: "Designs",
    rating: 4.9,
    year: "2025",
    description:
      "Packaging wrap decals and 3D visual models for NOHO peri-peri flavor chips.",
    link: "",
    colors: ["#d9230f", "#008a4b", "#ffdd00"],
    techStack: ["Cinema 4D", "Photoshop Mockups", "Illustrator"],
    scope: [
      "Bag packaging layout blueprint",
      "3D scene composition",
      "Logo visual adjustments",
    ],
  },
];

const categories = [
  "All",
  "Shopify Store",
  "Web App",
  "SEO Optimization",
  "Designs",
];

const stats = [
  { number: "50+", label: "Projects Completed", icon: "??" },
  { number: "100%", label: "Client Satisfaction", icon: "?" },
  { number: "4.9", label: "Average Rating", icon: "??" },
  { number: "25+", label: "Happy Clients", icon: "??" },
];


const heroStats = [
  { number: "3.2x", label: "Avg ROAS Gain" },
  { number: "99%", label: "Speed Index" },
  { number: "₹1.5Cr+", label: "GMV Managed" },
];

const awardClasses = ["award-one", "award-two", "award-three", "award-four"];

function Sparkline({ data }: { data: number[] }) {
  const gradId = useId();
  if (!data || data.length === 0) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 100;
  const height = 30;

  const points = data
    .map((val, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * height * 0.8 - height * 0.1;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={96} height={32} style={{ overflow: "visible", color: "var(--goods-lime)" }}>
      <motion.polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        points={points}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <path d={`M 0,${height} L ${points} L ${width},${height} Z`} fill={`url(#${gradId})`} opacity="0.25" />
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function RadialGauge({ value, label = "SEO Score" }: { value: number; label?: string }) {
  const radius = 20;
  const strokeWidth = 3.5;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="portfolio-gauge">
      <div className="portfolio-gauge-ring">
        <svg viewBox="0 0 48 48">
          <circle cx="24" cy="24" r={radius} fill="transparent" stroke="currentColor" strokeOpacity={0.12} strokeWidth={strokeWidth} />
          <motion.circle
            cx="24"
            cy="24"
            r={radius}
            fill="transparent"
            stroke="var(--goods-lime)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        {value}
      </div>
      <div>
        <small>{label}</small>
        <strong>Index Rating</strong>
      </div>
    </div>
  );
}

function ProjectImage({ project, sizes, priority }: { project: Portfolio; sizes: string; priority?: boolean }) {
  return (
    <div className="portfolio-media">
      <Image src={project.img} alt={project.name} fill sizes={sizes} priority={priority} style={{ objectFit: "cover", objectPosition: "top" }} />
    </div>
  );
}

function Swatches({ colors }: { colors?: string[] }) {
  return (
    <div className="portfolio-swatches">
      {(colors || ["#000000", "#ffffff", "#80e01a"]).map((c) => (
        <i key={c} style={{ backgroundColor: c }} title={c} />
      ))}
    </div>
  );
}

function FeaturedCardDeck({ items, onSelect }: { items: Portfolio[]; onSelect: (p: Portfolio) => void }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="portfolio-deck">
      {items.slice(0, 3).map((project, idx) => {
        const isCurrent = activeIndex === idx;

        let zIndex = 10 - idx;
        let scale = 1 - idx * 0.05;
        let translateY = idx * 22;
        let rotate = idx * -4;
        let opacity = 1 - idx * 0.25;

        if (isCurrent) {
          scale = 1.04;
          translateY = -8;
          rotate = 0;
          opacity = 1;
          zIndex = 20;
        }

        return (
          <motion.div
            key={project.id}
            style={{ zIndex }}
            animate={{ y: translateY, scale, rotate, opacity }}
            whileHover={isCurrent ? { scale: 1.07, y: -12 } : {}}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={() => {
              if (isCurrent) {
                onSelect(project);
              } else {
                setActiveIndex(idx);
              }
            }}
            className="portfolio-deck-card"
          >
            <Image src={project.img} alt={project.name} fill style={{ objectFit: "cover" }} sizes="300px" />
            <div className="portfolio-deck-label">
              <small>{project.category}</small>
              <div>{project.name}</div>
            </div>
          </motion.div>
        );
      })}

      <div className="portfolio-dots">
        {items.slice(0, 3).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={activeIndex === idx ? "active" : ""}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  const [selectedImage, setSelectedImage] = useState<Portfolio | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeTab, setActiveTab] = useState<"overview" | "metrics" | "scope">("overview");

  const filteredProjects = PortfolioData.filter(
    (project) => selectedCategory === "All" || project.category === selectedCategory,
  );

  const getCategoryCount = (category: string) => {
    if (category === "All") return PortfolioData.length;
    return PortfolioData.filter((p) => p.category === category).length;
  };

  const hasLink = (project: Portfolio) => {
    return project.link && project.link.trim() !== "";
  };

  const openProject = (project: Portfolio) => {
    setSelectedImage(project);
    setActiveTab("overview");
  };

  return (
    <div className="goods-page">
      <Navbar />

      <main>
        <PageCover
          kicker="Featured Client Projects"
          breadcrumb="Portfolio"
          title={
            <>
              We Build <em>Digital Masterpieces</em> That Perform.
            </>
          }
          description="Explore our portfolio of high-impact e-commerce stores, custom applications, and data-backed search strategies. We turn code into commercial growth."
          clip={1} variant="mosaic"
          primary={{ label: "Explore case studies", href: "#work" }}
          secondary={{ label: "Get Started Today", href: "/contact" }}
        />

        {/* Spotlight: hero metrics + featured card deck */}
        <section className="gp-section">
          <div className="gp-inner gp-split" style={{ alignItems: "center" }}>
            <div>
              <h2 className="section-title goods-reveal">
                <Bell />
                In the Spotlight
              </h2>
              <p className="gp-lead goods-reveal" style={{ marginTop: 24 }}>
                Tap the front card to open the full case study, or tap the cards behind it to bring them forward.
              </p>
              <div className="gp-stats goods-reveal" style={{ gridTemplateColumns: "repeat(3, 1fr)", marginTop: 40 }}>
                {heroStats.map((s) => (
                  <div className="gp-stat" key={s.label}>
                    <strong>{s.number}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="goods-reveal">
              <FeaturedCardDeck items={PortfolioData} onSelect={openProject} />
            </div>
          </div>
        </section>

        {/* Stats as drifting award cards */}
        <section className="recognition-section">
          <div className="award-field" aria-hidden="true">
            {stats.map((s, i) => (
              <span key={s.label} className={`award ${awardClasses[i]}`}>
                <span>
                  {s.icon} {s.number}
                </span>
                <small>{s.label}</small>
              </span>
            ))}
          </div>
          <div className="recognition-copy goods-reveal">
            <p>By the numbers</p>
            <h2>
              {stats.map((s, i) => (
                <span key={s.label}>
                  {s.number} {s.label}
                  {i < stats.length - 1 && <br />}
                </span>
              ))}
            </h2>
            <span>Real brands, real launches.</span>
          </div>
        </section>

        {/* Case study index */}
        <section id="work" className="gp-section gp-gridbg">
          <div className="gp-inner">
            <div className="gp-head goods-reveal">
              <div>
                <span className="gp-eyebrow">
                  <Asterisk /> Active Database: {PortfolioData.length} entries
                </span>
                <h2 className="gp-h2">
                  Explore Our <em>Technical Index</em>
                </h2>
                <p className="gp-lead">
                  Click any dashboard card below to access design blueprints, tech stacks, and live code statistics.
                </p>
              </div>
            </div>

            <div className="gp-tabs goods-reveal" style={{ marginTop: 32 }} role="tablist">
              {categories.map((category) => (
                <button
                  key={category}
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={selectedCategory === category ? "active" : ""}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                  <span className="portfolio-tab-count">{getCategoryCount(category)}</span>
                </button>
              ))}
            </div>

            <motion.div layout className="portfolio-grid">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => {
                  // Vorne (id 1) and TurfTown (id 7) are highlighted case studies in the "All" view
                  const isLargeBento = (project.id === 1 || project.id === 7) && selectedCategory === "All";
                  const motionProps = {
                    layout: true,
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0, scale: 0.9 },
                    transition: { duration: 0.4, delay: Math.min(index, 8) * 0.05 },
                    onClick: () => openProject(project),
                  };

                  if (isLargeBento) {
                    return (
                      <motion.div key={project.id} {...motionProps} className="landed-item portfolio-wide portfolio-card" role="button" tabIndex={0}>
                        <ProjectImage project={project} sizes="(max-width: 700px) 100vw, 66vw" />
                        <span className="creator-credit">
                          <span className="avatar-letter">GZ</span>
                          CASE STUDY HIGHLIGHT · {project.year}
                        </span>
                        <div className="landed-caption" style={{ right: 80 }}>
                          <small>{project.category}</small>
                          <h3>{project.name}</h3>
                          <div className="portfolio-landed-meta">
                            <p>{project.description}</p>
                            {project.metrics && (
                              <div className="portfolio-metric">
                                <div>
                                  <small>{project.metrics.label}</small>
                                  <strong>{project.metrics.value}</strong>
                                </div>
                                {project.metrics.graphData && <Sparkline data={project.metrics.graphData} />}
                              </div>
                            )}
                          </div>
                          <div className="portfolio-landed-meta">
                            {(project.techStack || ["Liquid", "Tailwind"]).slice(0, 3).map((tech) => (
                              <span key={tech} className="portfolio-chip">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                        <span className="landed-arrow" title="Explore Case">
                          <ArrowUpRight />
                        </span>
                      </motion.div>
                    );
                  }

                  const isDesign = project.category === "Designs";

                  return (
                    <motion.div key={project.id} {...motionProps} className="gp-media-card portfolio-card" role="button" tabIndex={0}>
                      <ProjectImage project={project} sizes="(max-width: 700px) 100vw, 33vw" />
                      <div className="gp-media-caption">
                        <div className="portfolio-caption-body">
                          <div className="portfolio-row" style={{ marginTop: 0 }}>
                            <span className={`product-tag${isDesign ? " staff-tag" : ""}`} style={{ position: "static", opacity: 1 }}>
                              {project.year}
                            </span>
                            <span>{project.brand}</span>
                          </div>
                          <h3 style={{ marginTop: 10 }}>{project.name}</h3>
                          <p>{project.description}</p>

                          <div style={{ marginTop: 14 }}>
                            {isDesign ? (
                              <Swatches colors={project.colors} />
                            ) : project.seoValue ? (
                              <RadialGauge value={project.seoValue} />
                            ) : (
                              project.metrics && (
                                <div className="portfolio-metric">
                                  <div>
                                    <small>Performance Boost</small>
                                    <strong>{project.metrics.value}</strong>
                                  </div>
                                  {project.metrics.graphData && <Sparkline data={project.metrics.graphData.slice(0, 5)} />}
                                </div>
                              )
                            )}
                          </div>

                          <div className="portfolio-row">
                            <span>{isDesign ? "concept.dec" : project.category}</span>
                            <strong style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                              Details <ArrowUpRight size={14} />
                            </strong>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            <div className="goods-reveal" style={{ marginTop: 56, display: "flex", justifyContent: "center" }}>
              <Link href="/services" className="gz-b gz-b-outline">
                <LayoutGrid size={16} />
                Explore Services
              </Link>
            </div>
          </div>
        </section>

        <GoodsCta
          eyebrow="Let's collaborate"
          title="Ready to scale your"
          accent="digital footprint?"
          text="Let's collaborate to translate your requirements into a high-converting digital reality. We build custom applications and campaign setups optimized for absolute efficiency."
          action={{ label: "Get Started Today", href: "/contact" }}
        />
      </main>

      {/* Case study detail modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="portfolio-modal"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="portfolio-modal-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="gz-b gz-b-default gz-b-icon portfolio-close" onClick={() => setSelectedImage(null)} aria-label="Close modal">
                <X size={16} />
              </button>

              <div className="portfolio-modal-visual">
                <ProjectImage project={selectedImage} sizes="(max-width: 700px) 95vw, 45vw" priority />
                {selectedImage.category === "Designs" && <Swatches colors={selectedImage.colors || ["#000", "#fff"]} />}
              </div>

              <div className="portfolio-modal-body">
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span className="gp-pill gp-pill-active">{selectedImage.category}</span>
                    <span className="gp-muted">{selectedImage.year}</span>
                  </div>

                  <h2>{selectedImage.name}</h2>

                  <div className="gp-tabs" style={{ marginBottom: 24 }}>
                    {(["overview", "metrics", "scope"] as const).map((tab) => {
                      if (tab === "metrics" && !selectedImage.metrics && !selectedImage.seoValue) return null;
                      return (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={activeTab === tab ? "active" : ""}
                          style={{ textTransform: "capitalize" }}
                        >
                          {tab}
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ minHeight: 160 }}>
                    {activeTab === "overview" && (
                      <div>
                        <p className="gp-muted" style={{ lineHeight: 1.6 }}>
                          {selectedImage.description}
                        </p>
                        <div className="gp-grid gp-grid-2" style={{ gap: 10, marginTop: 20 }}>
                          <div className="portfolio-info">
                            <small>Partner Brand</small>
                            <strong>{selectedImage.brand}</strong>
                          </div>
                          <div className="portfolio-info">
                            <small>Client Review</small>
                            <strong style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                              <Star size={14} fill="#FFD700" color="#FFD700" />
                              {selectedImage.rating} / 5.0 Rating
                            </strong>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "metrics" && (
                      <div style={{ display: "grid", gap: 10 }}>
                        {selectedImage.metrics ? (
                          <>
                            <div className="portfolio-info">
                              <small>{selectedImage.metrics.label}</small>
                              <strong style={{ fontSize: 26, fontWeight: 500 }}>{selectedImage.metrics.value}</strong>
                            </div>
                            {selectedImage.metrics.graphData && (
                              <div className="portfolio-info" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div>
                                  <small>Growth Trajectory</small>
                                  <strong>Dynamic Performance Trend</strong>
                                </div>
                                <Sparkline data={selectedImage.metrics.graphData} />
                              </div>
                            )}
                          </>
                        ) : selectedImage.seoValue ? (
                          <>
                            <div className="portfolio-info">
                              <RadialGauge value={selectedImage.seoValue} />
                            </div>
                            <div className="portfolio-info">
                              <small>SEO BENCHMARK AUDIT</small>
                              <p style={{ fontSize: 13, lineHeight: 1.55 }}>
                                Our search architecture optimization achieved 95%+ ratings on page performance, layout
                                shift indices, and crawl efficiency metrics.
                              </p>
                            </div>
                          </>
                        ) : null}
                      </div>
                    )}

                    {activeTab === "scope" && (
                      <div>
                        <ul className="gp-list">
                          {(selectedImage.scope || ["E-commerce Consulting", "Custom UI/UX Design", "Performance Optimization"]).map(
                            (item, i) => (
                              <li key={i}>{item}</li>
                            ),
                          )}
                        </ul>
                        <div style={{ marginTop: 20 }}>
                          <small className="gp-muted" style={{ fontSize: 11, textTransform: "uppercase" }}>
                            Technologies Employed
                          </small>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
                            {(selectedImage.techStack || ["Next.js", "React", "TailwindCSS"]).map((tech, i) => (
                              <span key={i} className="gp-pill">
                                <Check size={12} />
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ marginTop: 24 }}>
                  {hasLink(selectedImage) ? (
                    <a
                      href={selectedImage.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gz-b gz-b-default"
                      style={{ width: "100%", justifyContent: "center" }}
                    >
                      <ExternalLink size={14} />
                      Visit Live Project
                    </a>
                  ) : (
                    <span className="gz-b gz-b-outline" style={{ width: "100%", justifyContent: "center", cursor: "default" }}>
                      Concept Preview
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
