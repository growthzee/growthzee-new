"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Asterisk, ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { MotionToggle, ReferenceMedia, useRevealAll, type MediaClip } from "./motion";
import { HelpWidget } from "./HelpWidget";
import "@/app/goods.css";
import "@/app/goods-kit.css";
import "@/app/goods-hero.css";

export { serviceClips } from "./service-clips";
export { MotionToggle, ReferenceMedia, useMotion, useRevealAll } from "./motion";

export const callLink = whatsappLink(
  "Hi GrowthZee! I'd like to book a free strategy call for my brand.",
);

export const navItems = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Case Studies", href: "/portfolio" },
  { name: "Packages", href: "/packages" },
  { name: "Growthzee Partners", href: "/growthzee-partners" },
  { name: "About Us", href: "/about-us" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

export function GoodsHeader() {
  const [menu, setMenu] = useState(false);
  const pathname = usePathname();
  useRevealAll();

  useEffect(() => setMenu(false), [pathname]);

  return (
    <>
      <header className="goods-header">
        <div className="header-left">
          <button className="gz-b menu-button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={menu ? "Close menu" : "Open menu"}>
            {menu ? "Close" : "Menu"}
            {menu ? <X size={14} /> : <Plus size={14} />}
          </button>
          <Link href="/services" className="gz-b gz-b-ghost all-assets">All services</Link>
          <Link href="/packages" className="gz-b gz-b-ghost all-assets">Packages</Link>
        </div>
        <Link className="goods-brand" href="/" aria-label="GrowthZee home">
          <img src="/images/logo-dark.png" alt="GrowthZee" />
        </Link>
        <div className="header-right">
          <MotionToggle />
          <a href={callLink} target="_blank" rel="noopener noreferrer" className="gz-b gz-b-outline header-contact">
            Book a call <ArrowUpRight size={14} />
          </a>
        </div>
      </header>
      <HelpWidget />
      {menu && (
        <nav className="goods-menu" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenu(false)} aria-current={pathname === item.href ? "page" : undefined}>
              {item.name}
              <ArrowUpRight />
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}

export function GoodsFooter() {
  return (
    <footer className="goods-footer">
      <div className="footer-top">
        <Link href="/" className="goods-brand goods-brand-footer" aria-label="GrowthZee home">
          <img src="/images/logo-dark.png" alt="GrowthZee" />
        </Link>
        <p>
          Good people. Great marketing.
          <br />
          <a href="mailto:support@growthzee.com">support@growthzee.com</a> · +91 99638 32825
          <br />
          Shyam Nagar, Raipur, Chhattisgarh 492006
        </p>
        <a href={callLink} target="_blank" rel="noopener noreferrer" className="gz-b gz-b-outline">
          Message us on WhatsApp
          <ArrowUpRight />
        </a>
      </div>
      <div className="footer-links">
        {[
          ["Services", "/services"],
          ["Packages", "/packages"],
          ["Case studies", "/portfolio"],
          ["Growthzee Partners", "/growthzee-partners"],
          ["About us", "/about-us"],
          ["Blogs", "/blogs"],
          ["Contact", "/contact"],
          ["LinkedIn", "https://www.linkedin.com/company/growthzee/"],
          ["Instagram", "https://www.instagram.com/growthzee"],
        ].map(([label, href]) => (
          <Link key={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {label}
            <ArrowUpRight size={16} />
          </Link>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} GrowthZee · A Lecomake business</span>
        <span>Stay curious. Keep growing.</span>
        <a href="#top">Back to top ↑</a>
      </div>
      <div className="footer-wordmark" aria-hidden="true">GROWTHZEE.</div>
    </footer>
  );
}

type CoverAction = { label: string; href: string };
type CoverFeature = { title: string; subtitle: string; href: string; clip?: number; tag?: string };

export type HeroVariant = "cover" | "split" | "strip" | "browser" | "phone" | "collage" | "circle" | "inline" | "mosaic";

function ActionLink({ action, className, children }: { action: CoverAction; className: string; children: ReactNode }) {
  return action.href.startsWith("http") ? (
    <a href={action.href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  ) : (
    <Link href={action.href} className={className}>{children}</Link>
  );
}

function HeroActions({ primary, secondary, tone }: { primary?: CoverAction; secondary?: CoverAction; tone: "light" | "dark" }) {
  if (!primary && !secondary) return null;
  return (
    <div className={`gh-actions gh-actions-${tone}`}>
      {primary && (
        <ActionLink action={primary} className="gz-b gz-b-default gh-btn">
          {primary.label}
          <ArrowUpRight />
        </ActionLink>
      )}
      {secondary && (
        <ActionLink action={secondary} className="gz-b gz-b-outline gh-btn">
          {secondary.label}
          <ArrowUpRight />
        </ActionLink>
      )}
    </div>
  );
}

function FeatureChip({ feature, className = "" }: { feature?: CoverFeature; className?: string }) {
  if (!feature) return null;
  return (
    <Link href={feature.href} className={`gh-chip ${className}`}>
      <ReferenceMedia index={feature.clip ?? 4} alt="" />
      <div>
        <strong>{feature.title}</strong>
        <small>{feature.subtitle}</small>
      </div>
      <ArrowUpRight />
    </Link>
  );
}

const seq = (start: number, n: number) => Array.from({ length: n }, (_, i) => (start + i * 3) % 8);

export function PageCover({
  kicker,
  title,
  description,
  clip = 2,
  source,
  primary,
  secondary,
  feature,
  breadcrumb,
  variant = "cover",
}: {
  kicker: string;
  title: ReactNode;
  description?: ReactNode;
  clip?: number;
  /** Custom video used instead of clip (split layout only) */
  source?: MediaClip;
  primary?: CoverAction;
  secondary?: CoverAction;
  feature?: CoverFeature;
  breadcrumb?: string;
  variant?: HeroVariant;
}) {
  const copy = (tone: "light" | "dark", center = false) => (
    <div className={`gh-copy ${center ? "gh-center" : ""}`}>
      <span className={`gh-kicker gh-kicker-${tone}`}>{kicker}</span>
      <h1 className="gh-title">{title}</h1>
      {description && <p className="gh-desc">{description}</p>}
      <HeroActions primary={primary} secondary={secondary} tone={tone} />
    </div>
  );

  if (variant === "split") {
    return (
      <section id="top" className="gh gh-split">
        {copy("light")}
        <div className="gh-split-media">
          <ReferenceMedia index={clip} source={source} alt="" />
          <span className="gh-badge"><Asterisk /></span>
          <FeatureChip feature={feature} className="gh-split-chip" />
        </div>
        {breadcrumb && <span className="gh-crumb">{breadcrumb}</span>}
      </section>
    );
  }

  if (variant === "strip") {
    const tiles = seq(clip, 6);
    return (
      <section id="top" className="gh gh-strip">
        {copy("dark", true)}
        <div className="gh-strip-band" aria-hidden="true">
          <div className="gh-strip-track">
            {[...tiles, ...tiles].map((c, i) => (
              <ReferenceMedia key={i} index={c} alt="" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (variant === "browser") {
    return (
      <section id="top" className="gh gh-browser">
        {copy("light", true)}
        <div className="gh-browser-stage">
          <div className="gh-window">
            <div className="gh-window-bar">
              <i /><i /><i />
              <span>growthzee.com{breadcrumb ? ` / ${breadcrumb.toLowerCase()}` : ""}</span>
            </div>
            <ReferenceMedia index={clip} alt="" />
          </div>
          <FeatureChip feature={feature} className="gh-browser-chip" />
        </div>
      </section>
    );
  }

  if (variant === "phone") {
    return (
      <section id="top" className="gh gh-phone">
        {copy("light")}
        <div className="gh-phone-stage">
          <div className="gh-phone-frame">
            <span className="gh-phone-notch" />
            <ReferenceMedia index={clip} alt="" />
          </div>
          <span className="gh-float gh-float-a">♥ 12.4k</span>
          <span className="gh-float gh-float-b">▶ {kicker}</span>
          <FeatureChip feature={feature} className="gh-phone-chip" />
        </div>
      </section>
    );
  }

  if (variant === "collage") {
    const tiles = seq(clip, 5);
    return (
      <section id="top" className="gh gh-collage">
        <div className="gh-collage-field" aria-hidden="true">
          {tiles.map((c, i) => (
            <div key={i} className={`gh-collage-tile gh-tile-${i}`}>
              <ReferenceMedia index={c} alt="" />
            </div>
          ))}
        </div>
        <div className="gh-collage-card">{copy("light", true)}</div>
      </section>
    );
  }

  if (variant === "circle") {
    const ring = `${kicker} ✳ GrowthZee ✳ ${kicker} ✳ GrowthZee ✳ `;
    return (
      <section id="top" className="gh gh-circle">
        {copy("dark")}
        <div className="gh-circle-stage">
          <svg className="gh-ring-text" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="gh-ring-path" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
            </defs>
            <text><textPath href="#gh-ring-path">{ring.toUpperCase()}</textPath></text>
          </svg>
          <div className="gh-circle-media">
            <ReferenceMedia index={clip} alt="" />
          </div>
          <FeatureChip feature={feature} className="gh-circle-chip" />
        </div>
      </section>
    );
  }

  if (variant === "inline") {
    return (
      <section id="top" className="gh gh-inline">
        <span className="gh-kicker gh-kicker-light">{kicker}</span>
        <h1 className="gh-title">{title}</h1>
        <div className="gh-inline-row">
          <div className="gh-inline-pill">
            <ReferenceMedia index={clip} alt="" />
          </div>
          <div>
            {description && <p className="gh-desc">{description}</p>}
            <HeroActions primary={primary} secondary={secondary} tone="light" />
          </div>
        </div>
        <div className="gh-inline-band">
          <ReferenceMedia index={(clip + 3) % 8} alt="" />
          <span className="gh-inline-stamp"><Asterisk /><b>Scroll to explore</b></span>
        </div>
      </section>
    );
  }

  if (variant === "mosaic") {
    const tiles = seq(clip, 3);
    return (
      <section id="top" className="gh gh-mosaic">
        {copy("dark")}
        <div className="gh-mosaic-grid">
          {tiles.map((c, i) => (
            <div key={i} className={`gh-mosaic-tile gh-mosaic-${i}`}>
              <ReferenceMedia index={c} alt="" />
            </div>
          ))}
          {feature ? (
            <Link href={feature.href} className="gh-mosaic-tile gh-mosaic-lime">
              <small>{feature.tag ?? kicker}</small>
              <strong>{feature.title}</strong>
              <span>{feature.subtitle} <ArrowUpRight /></span>
            </Link>
          ) : (
            <div className="gh-mosaic-tile gh-mosaic-lime">
              <small>{breadcrumb ?? "GrowthZee"}</small>
              <strong>{kicker}</strong>
              <Asterisk />
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section id="top" className="gp-cover">
      <ReferenceMedia index={clip} className="cover-film" alt="" />
      <div className="cover-shade" />
      <div className="cover-kicker">{kicker}</div>
      {breadcrumb && <div className="gp-breadcrumb">{breadcrumb}</div>}
      <div className="cover-copy">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {(primary || secondary) && (
          <div className="gp-cover-actions">
            {primary && (
              <ActionLink action={primary} className="gz-b gz-b-default cover-cta">
                {primary.label}
                <ArrowUpRight />
              </ActionLink>
            )}
            {secondary && (
              <ActionLink action={secondary} className="gz-b gz-b-outline">
                {secondary.label}
                <ArrowUpRight />
              </ActionLink>
            )}
          </div>
        )}
      </div>
      {feature && (
        <Link href={feature.href} className="gz-b cover-feature">
          <ReferenceMedia index={feature.clip ?? 4} alt="" />
          <div>
            <span>{feature.title}</span>
            <small>{feature.subtitle}</small>
          </div>
          {feature.tag && <span className="product-tag staff-tag">{feature.tag}</span>}
          <ArrowUpRight />
        </Link>
      )}
    </section>
  );
}

export type RailItem = { name: string; category: string; clip: number; source?: MediaClip; tag: string; href: string; blue?: boolean };

export function ProductRail({ items, label }: { items: RailItem[]; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    let frame = 0;
    let previous = 0;
    let engaged = false;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
    });
    observer.observe(rail);
    const pause = () => { engaged = true; };
    const resume = () => { engaged = false; };
    rail.addEventListener("pointerenter", pause);
    rail.addEventListener("pointerleave", resume);
    rail.addEventListener("focusin", pause);
    rail.addEventListener("focusout", resume);
    const tick = (time: number) => {
      const delta = Math.min(time - previous, 32);
      previous = time;
      if (visible && !engaged && !document.hidden && document.documentElement.getAttribute("data-artwork-motion") === "playing") {
        rail.scrollLeft += delta * 0.035;
        if (rail.scrollLeft >= (rail.scrollWidth - rail.clientWidth) / 2) rail.scrollLeft = 0;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      rail.removeEventListener("pointerenter", pause);
      rail.removeEventListener("pointerleave", resume);
      rail.removeEventListener("focusin", pause);
      rail.removeEventListener("focusout", resume);
    };
  }, []);

  return (
    <>
      <div className="rail-controls">
        <button className="gz-b gz-b-outline gz-b-icon" aria-label={`Previous ${label}`} onClick={() => ref.current?.scrollBy({ left: -640, behavior: "smooth" })}>
          <ChevronLeft />
        </button>
        <button className="gz-b gz-b-outline gz-b-icon" aria-label={`Next ${label}`} onClick={() => ref.current?.scrollBy({ left: 640, behavior: "smooth" })}>
          <ChevronRight />
        </button>
      </div>
      <div ref={ref} className="product-rail">
        {[...items, ...items].map((p, i) => (
          <Link href={p.href} className="product-card" key={`${p.name}-${i}`}>
            <ReferenceMedia index={p.clip} source={p.source} alt={p.name} />
            <div className="product-caption">
              <div>
                <h3>{p.name}</h3>
                <p>{p.category}</p>
              </div>
              <span className={`product-tag ${p.blue ? "staff-tag" : ""}`}>
                {p.tag}
                <ArrowUpRight size={12} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

/** Dark closing call-to-action, same as the homepage's "No limits" block. */
export function GoodsCta({ eyebrow = "Now or never", title, accent, text, action }: { eyebrow?: string; title: string; accent: string; text?: string; action?: CoverAction }) {
  const a = action ?? { label: "Book a free call", href: callLink };
  return (
    <section className="access-section">
      <span>{eyebrow}</span>
      <h2>
        {title}
        <br />
        <em>{accent}</em>
      </h2>
      {text && <p>{text}</p>}
      {a.href.startsWith("http") ? (
        <a href={a.href} target="_blank" rel="noopener noreferrer" className="gz-b gz-b-default">{a.label}<ArrowUpRight /></a>
      ) : (
        <Link href={a.href} className="gz-b gz-b-default">{a.label}<ArrowUpRight /></Link>
      )}
    </section>
  );
}
