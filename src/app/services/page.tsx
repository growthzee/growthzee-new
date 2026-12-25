"use client";

import Navbar from "@/common/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Asterisk, MoveUpRight, Sparkles } from "lucide-react";
import { GoodsCta, PageCover, ProductRail, ReferenceMedia, callLink, serviceClips, type RailItem } from "@/components/goods";
import "./services.css";

// --- Main Services Data ---
const servicesData = [
  {
    id: "01",
    title: "Social Media Handling (Organic)",
    link: "/social-media-management",
    description:
      "Engage your audience and build brand loyalty with data-driven social strategies across Instagram, LinkedIn, and TikTok.",
    tags: ["Content Strategy", "Community Mgmt", "Influencer Marketing"],
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full stroke-black stroke-[1.5] fill-none"
      >
        <circle cx="50" cy="50" r="45" strokeDasharray="4,4" />
        <line x1="50" y1="25" x2="50" y2="75" />
        <line x1="25" y1="50" x2="75" y2="50" />
      </svg>
    ),
  },
  {
    id: "02",
    title: "Performance Marketing",
    link: "/performance-marketing",
    description:
      "Maximize ROI with targeted ad campaigns. We optimize every dollar spent on Meta, Google, and beyond to drive conversions.",
    tags: ["PPC", "Media Buying", "Conversion Rate Optimization"],
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full stroke-black stroke-[1.5] fill-none"
      >
        <circle cx="35" cy="40" r="25" />
        <circle cx="65" cy="40" r="25" />
        <circle cx="50" cy="65" r="25" />
      </svg>
    ),
  },
  {
    id: "03",
    title: "Ecommerce Management",
    link: "/ecommerce-management",
    description:
      "Scale your online store with full-service management. From inventory planning to customer experience, we handle the operations.",
    tags: ["Shopify Experts", "Inventory Ops", "CX Strategy"],
    icon: (
      <svg
        viewBox="0 0 100 60"
        className="w-full h-full stroke-black stroke-[1.5] fill-none"
      >
        <rect x="2" y="2" width="96" height="56" />
        <path d="M2,58 C2,2 98,2 98,58" />
        <line x1="61" y1="2" x2="61" y2="58" />
        <line x1="61" y1="38" x2="98" y2="38" />
        <path d="M61,38 C61,58 80,58 80,38" />
      </svg>
    ),
  },
  {
    id: "04",
    title: "Website & Web Design",
    link: "/website-design",
    description:
      "Create a stunning digital presence. We design high-performance websites that tell your brand story and convert visitors.",
    tags: ["UX/UI Design", "Next.js Development", "Responsive Design"],
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full stroke-black stroke-[1.5] fill-none"
      >
        <circle cx="50" cy="50" r="6" />
        <circle cx="20" cy="80" r="5" />
        <circle cx="80" cy="20" r="5" />
        <circle cx="80" cy="80" r="5" />
        <circle cx="20" cy="20" r="5" />
        <line x1="50" y1="50" x2="20" y2="80" />
        <line x1="50" y1="50" x2="80" y2="20" />
        <line x1="50" y1="50" x2="80" y2="80" />
        <line x1="50" y1="50" x2="20" y2="20" />
      </svg>
    ),
  },
  {
    id: "05",
    title: "SEO Optimization",
    link: "/seo",
    description:
      "Climb the rankings and stay there. Our technical and content SEO strategies drive sustainable organic traffic growth.",
    tags: ["Technical SEO", "Link Building", "Content Marketing"],
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full stroke-black stroke-[1.5] fill-none"
      >
        <circle cx="50" cy="50" r="8" />
        {[...Array(12)].map((_, i) => (
          <line
            key={i}
            x1="50"
            y1="50"
            x2="50"
            y2="10"
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}
      </svg>
    ),
  },
  // {
  //   id: "06",
  //   title: "Lead Generation",
  //   link: "/lead-generation",
  //   description:
  //     "High‑intent, qualified leads for real estate and other high‑ticket services using Meta and Google ads.",
  //   tags: ["Real Estate", "High Ticket", "Funnel Strategy"],
  //   icon: (
  //     <svg
  //       viewBox="0 0 100 100"
  //       className="w-full h-full stroke-black stroke-[1.5] fill-none"
  //     >
  //       {/* Funnel Shape */}
  //       <polygon points="20,20 80,20 55,65 55,90 45,90 45,65" />
  //       <line x1="20" y1="20" x2="80" y2="20" />
  //       {/* Dotted path for flow */}
  //       <circle cx="50" cy="35" r="2" fill="black" stroke="none" />
  //       <circle cx="50" cy="45" r="2" fill="black" stroke="none" />
  //       <circle cx="50" cy="55" r="2" fill="black" stroke="none" />
  //     </svg>
  //   ),
  // },
];

const clips = [6, 3, 7, 1, 0];

const railItems: RailItem[] = servicesData.map((s, i) => ({
  name: s.title,
  category: s.tags[0],
  clip: clips[i % clips.length],
  source: serviceClips[s.link],
  tag: s.id,
  href: s.link,
  blue: i % 2 === 1,
}));

export default function ServicesPage() {
  const [active, setActive] = useState(0);
  const current = servicesData[active];

  return (
    <div className="goods-page">
      <Navbar />

      <PageCover
        kicker="Our Expertise"
        breadcrumb="Home / Services"
        title={
          <>
            Digital solutions that <em>accelerate</em> growth.
          </>
        }
        description="We don't just run ads; we build ecosystems. From acquisition to retention, our holistic approach ensures sustainable scaling for ambitious brands."
        clip={1} variant="collage"
        primary={{ label: "Book a Free Consultation", href: callLink }}
        secondary={{ label: "SEO Optimization", href: "/seo" }}
      />

      <section className="goods-section">
        <h2 className="section-title goods-reveal">
          <Sparkles />
          All services
        </h2>
        <ProductRail items={railItems} label="services" />
      </section>

      <section className="library-section">
        <div className="library-label">
          What we do <Asterisk />
        </div>
        <div className="library-layout">
          <div className="category-list">
            {servicesData.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={active === i ? "category-active" : ""}
              >
                <span>{s.title}</span>
                <MoveUpRight />
              </button>
            ))}
          </div>
          <div className="category-preview">
            <ReferenceMedia key={active} index={clips[active % clips.length]} source={serviceClips[current.link]} alt={`${current.title} preview`} />
            <div className="services-preview-head">
              <span className="services-preview-icon">{current.icon}</span>
              <span className="services-preview-num">[{current.id}]</span>
            </div>
            <p>{current.description}</p>
            <div className="services-tags">
              {current.tags.map((tag) => (
                <span key={tag} className="gp-pill">
                  {tag}
                </span>
              ))}
            </div>
            <Link href={current.link}>
              Take a closer look
              <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="gp-section gp-gridbg">
        <div className="gp-inner">
          <div className="gp-grid gp-grid-3">
            {servicesData.map((service, i) => (
              <Link
                key={service.id}
                href={service.link}
                className="gp-card goods-reveal services-card"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="gp-card-num">
                  <span>[{service.id}]</span>
                  <ArrowUpRight size={16} />
                </div>
                <span className="services-card-icon">{service.icon}</span>
                <h3 className="gp-h3">{service.title}</h3>
                <p className="gp-muted">{service.description}</p>
                <div className="services-tags">
                  {service.tags.map((tag) => (
                    <span key={tag} className="gp-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoodsCta
        eyebrow="Stop guessing"
        title="Ready to scale"
        accent="your brand?"
        text="Stop guessing and start growing. Schedule a free strategy call with our team today."
        action={{ label: "Book a Free Consultation", href: callLink }}
      />
      <Footer />
    </div>
  );
}
