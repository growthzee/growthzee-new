"use client";

import { useState } from "react";
import Navbar from "@/common/Navbar";
import Footer from "@/components/Footer";
import { PageCover, ReferenceMedia, callLink } from "@/components/goods";
import {
  ArrowUpRight,
  Asterisk,
  BarChart3,
  Globe,
  Package,
  Search,
  Settings,
  ShoppingCart,
  Star,
  CheckCircle2,
  XCircle,
  Plus,
  Quote,
} from "lucide-react";

// --- Data ---
const services = [
  {
    id: "01",
    title: "Seller Central Ops",
    desc: "Fully managed Amazon and Flipkart accounts - no stress for you. We take care of product posts, stock status, progress tracking, also rule updates, so you stay free to grow your business while we sort out the messy details behind the scenes.",
    icon: <Settings size={20} />,
  },
  {
    id: "02",
    title: "Listing SEO",
    desc: "We create web-friendly titles and descriptions packed with popular search terms. So your items show up faster in results - thanks to smart online strategies that boost visibility right when shoppers are looking.",
    icon: <Search size={20} />,
  },
  {
    id: "03",
    title: "PPC Dominance",
    desc: "Aggressive PPC moves made for Amazon plus Flipkart. Our focus? Drop ACOS while boosting sales using Sponsored Products, Brands, or Display Ads instead. Real results only - no fluff. Better returns every time",
    icon: <BarChart3 size={20} />,
  },
  {
    id: "04",
    title: "Brand Stores",
    desc: "We craft top-notch product pages plus brand stores that boost interaction, also sales. Through our online marketing help, your business gets ahead - different from everyone else selling similar stuff.",
    icon: <Globe size={20} />,
  },
  {
    id: "05",
    title: "Inventory Logic",
    desc: "Using data-driven forecasting, we prevent stockouts and manage FBA shipments smoothly. Our digital marketing company aligns your supply chain with real customer demand.",
    icon: <Package size={20} />,
  },
];

const marketplaces = [
  { name: "Amazon", color: "#FF9900" },
  { name: "Flipkart", color: "#2874F0" },
  { name: "Meesho", color: "#f43397" },
  { name: "Myntra", color: "#ff3f6c" },
  { name: "Ajio", color: "#2c4152" },
  { name: "Nykaa", color: "#fc2779" },
];

const timeline = [
  {
    step: "01",
    title: "Audit",
    text: "We take a close look at product listings, store performance, while checking where rivals fall short. Since we’re top-rated in online promotion, our reviews uncover unseen chances that lift revenue quickly.",
  },
  {
    step: "02",
    title: "Optimize",
    text: "From SEO to product images and A+ content, our team revamps everything for higher conversions. This is where our digital marketing agency delivers real impact.",
  },
  {
    step: "03",
    title: "Launch",
    text: "We run targeted ad campaigns that boost sales right away - so you see results fast. Our online marketing makes sure each rupee works hard for your business instead of vanishing into thin air.",
  },
  {
    step: "04",
    title: "Scale",
    text: "Using advanced analytics, we expand into new marketplaces and scale ad spend profitably — the reason we’re known for the best digital marketing in India.",
  },
];

const stats = [
  { label: "Avg. Revenue Growth", value: "300%" },
  { label: "Reduction in ACOS", value: "25%" },
  { label: "Listings Optimized", value: "10k+" },
  { label: "Client Retention", value: "96%" },
];

const comparison = [
  {
    title: "Freelancer",
    text: "Cheaper, but limited capabilities and reliability.",
    strategy: false,
    design: false,
    cost: "$",
    highlight: false,
  },
  {
    title: "In-House Team",
    text: "Expensive overheads, training costs, and management headaches.",
    strategy: true,
    design: true,
    cost: "$$$$$",
    highlight: false,
  },
  {
    title: "Our Agency",
    text: "Full stack expert team for a fraction of the cost.",
    strategy: true,
    design: true,
    cost: "$$",
    highlight: true,
  },
];

const testimonials = [
  {
    name: "Sarah Jenkins",
    brand: "EcoHome Essentials",
    quote:
      "We were stuck at ₹5L/month for a year. These guys came in, fixed our catalog, and we hit ₹25L in just 90 days.",
    stat: "+400% Growth",
  },
  {
    name: "Rahul Verma",
    brand: "Urban Kicks",
    quote:
      "The ACOS reduction was immediate. They cut our wasted ad spend and reinvested it into ranking. Profitable from month one.",
    stat: "18% ACOS",
  },
  {
    name: "Priya D.",
    brand: "Luxe Beauty",
    quote:
      "Listing design matters. The A+ content they designed completely changed our conversion rate. Professional, fast, and aggressive.",
    stat: "4.5% Conv. Rate",
  },
];

const pdfPath = "/Growthzee_Amazon_Performance_growth_partner.pdf";

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "12px 0",
  borderBottom: "1px solid color-mix(in oklab, currentColor 15%, transparent)",
} as const;

export default function EcommerceManagement() {
  return (
    <div className="goods-page">
      <Navbar />

      <PageCover
        kicker="Ecommerce Experts"
        title={
          <>
            Sell <em>more.</em>
            <br />
            Stress less.
          </>
        }
        description="As the best digital marketing company ., we handle all your Amazon, Flipkart, and Meesho tasks - product pages, promotions, stock, daily workflows - freeing you up to create a brand people enjoy. Full control of your profiles along with results-focused ad campaigns helps boost sales without stress"
        clip={4} variant="circle"
        primary={{ label: "Learn More", href: pdfPath }}
        feature={{
          title: "Amazon Performance Partner",
          subtitle: "Download the PDF",
          href: pdfPath,
          clip: 7,
          tag: "PDF",
        }}
        breadcrumb="Services / Ecommerce Management"
      />

      {/* --- Marketplace Marquee --- */}
      <section className="family-section">
        <div className="family-heading goods-reveal">
          <h2>
            Every marketplace.
            <br />
            One team<span>✳</span>
          </h2>
        </div>
        {[0, 1].map((row) => (
          <div className={`family-marquee family-row-${row}`} key={row}>
            <div className="family-track">
              {Array.from({ length: 2 }, (_, repeat) =>
                marketplaces.map((m, i) => (
                  <span className="family-person" key={`${repeat}-${m.name}`}>
                    <span className={`family-avatar avatar-${i % 4}`}>
                      {m.name.slice(0, 2)}
                    </span>
                    {m.name}
                  </span>
                )),
              )}
            </div>
          </div>
        ))}
      </section>

      {/* --- Services Grid --- */}
      <section className="gp-section">
        <div className="gp-inner">
          <div className="gp-head goods-reveal">
            <div>
              <span className="gp-eyebrow">
                <Asterisk /> What we do
              </span>
              <h2 className="gp-h2">
                Complete <em>Dominance.</em>
              </h2>
            </div>
            <p className="gp-lead">
              We don't just "manage" accounts. We aggressively optimize every
              single touchpoint to squeeze maximum revenue from the marketplaces.
            </p>
          </div>

          <div className="gp-grid gp-grid-3">
            <div className="gp-media-card goods-reveal">
              <ReferenceMedia index={4} alt="Marketplace operations" />
              <div className="gp-media-caption">
                <ShoppingCart size={18} />
                <span>Amazon · Flipkart · Meesho</span>
              </div>
            </div>
            {services.map((s, i) => {
              const featured = s.id === "03";
              return (
                <div
                  key={s.id}
                  className={`gp-card ${featured ? "gp-card-lime" : ""} goods-reveal`}
                  style={{ transitionDelay: `${(i + 1) * 80}ms` }}
                >
                  <div className="gp-card-num">
                    <span>[{s.id}]</span>
                    {featured && <span>Highest ROI Service</span>}
                  </div>
                  <div className="gp-card-icon">{s.icon}</div>
                  <h3 className="gp-h3">{s.title}</h3>
                  <p className={featured ? "" : "gp-muted"}>{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- Comparison Section --- */}
      <section className="gp-section gp-dark">
        <div className="gp-inner">
          <div className="gp-head gp-head-center goods-reveal">
            <span className="gp-eyebrow">
              <Asterisk /> The smarter choice
            </span>
            <h2 className="gp-h2">
              Don't Build a <em>Team.</em> <br />
              Buy a System.
            </h2>
          </div>

          <div className="gp-grid gp-grid-3">
            {comparison.map((c, i) => (
              <div
                key={c.title}
                className={`gp-card ${c.highlight ? "gp-card-lime" : ""} goods-reveal`}
                style={{ transitionDelay: `${i * 80}ms`, opacity: c.highlight ? undefined : 0.75 }}
              >
                <h3 className="gp-h3">{c.title}</h3>
                <p className={c.highlight ? "" : "gp-muted"} style={{ minHeight: 48 }}>
                  {c.text}
                </p>
                <div style={rowStyle}>
                  <span>Strategy</span>
                  {c.strategy ? <CheckCircle2 size={20} /> : <XCircle size={20} style={{ color: "var(--goods-pink)" }} />}
                </div>
                <div style={rowStyle}>
                  <span>Design + Ads</span>
                  {c.design ? <CheckCircle2 size={20} /> : <XCircle size={20} style={{ color: "var(--goods-pink)" }} />}
                </div>
                <div style={rowStyle}>
                  <span>Cost</span>
                  <strong>{c.cost}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Stats Section --- */}
      <section className="gp-section gp-section-tight gp-lime">
        <div className="gp-inner">
          <div className="gp-stats">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="gp-stat goods-reveal"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Timeline Process --- */}
      <section className="gp-section gp-gridbg">
        <div className="gp-inner">
          <div className="gp-head gp-head-center goods-reveal">
            <span className="gp-eyebrow">
              <Asterisk /> Our process
            </span>
            <h2 className="gp-h2">
              Blueprint to <span className="gp-tilt">Bestseller</span>
            </h2>
            <p className="gp-lead">
              Our tested method runs on best digital marketing companies help that
              all over India rely on - so you know it works.
            </p>
          </div>

          <div className="gp-grid gp-grid-4">
            {timeline.map((item, i) => (
              <div
                key={item.step}
                className="gp-card goods-reveal"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="gp-card-num">
                  <span>[{item.step}]</span>
                </div>
                <h3 className="gp-h3">{item.title}</h3>
                <p className="gp-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="gp-section gp-dark">
        <div className="gp-inner">
          <div className="gp-head goods-reveal">
            <div>
              <span className="gp-eyebrow">
                <Asterisk /> Client stories
              </span>
              <h2 className="gp-h2">
                Results <em>Talk.</em>
              </h2>
              <p className="gp-lead">Don't take our word for it.</p>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={20}
                  fill="var(--goods-lime)"
                  style={{ color: "var(--goods-lime)" }}
                />
              ))}
            </div>
          </div>

          <div className="gp-grid gp-grid-3">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="gp-card goods-reveal"
                style={{ transitionDelay: `${i * 80}ms`, display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 300 }}
              >
                <div>
                  <Quote size={28} style={{ color: "var(--goods-lime)", marginBottom: 20 }} />
                  <p className="gp-lead">"{t.quote}"</p>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginTop: 24 }}>
                  <div>
                    <h4 style={{ margin: 0, fontWeight: 600 }}>{t.name}</h4>
                    <p className="gp-muted" style={{ margin: 0, fontSize: 12, textTransform: "uppercase" }}>
                      {t.brand}
                    </p>
                  </div>
                  <span className="product-tag">{t.stat}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FAQ Section --- */}
      <section className="gp-section gp-white">
        <div className="gp-inner" style={{ maxWidth: 900 }}>
          <div className="gp-head gp-head-center goods-reveal">
            <span className="gp-eyebrow">
              <Asterisk /> FAQ
            </span>
            <h2 className="gp-h2">Common Questions</h2>
          </div>
          <FAQItem
            question="Do you guarantee sales?"
            answer="We guarantee the planning, the work, and the optimization. Although no one can take control of the market, we let our results do the talking."
          />
          <FAQItem
            question="What is your pricing structure?"
            answer="Our hybrid model is composed of a flat retainer + a small percentage of the revenue."
          />
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="access-section">
        <span>Now or never</span>
        <h2>
          Stop losing sales
          <br />
          <em>to competitors.</em>
        </h2>
        <p>
          Your customers are searching for you right now. Let's make sure
          they find you.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 36 }}>
          <a href={callLink} target="_blank" rel="noopener noreferrer" className="gz-b gz-b-default">
            Get Started
            <ArrowUpRight />
          </a>
          <a href={pdfPath} download="Growthzee_Amazon_Performance_growth_partner.pdf" className="gz-b gz-b-outline">
            Learn More
            <ArrowUpRight />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// --- Helper Component ---
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`gp-acc-item goods-reveal ${isOpen ? "open" : ""}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="gp-acc-q"
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        <span className="gp-acc-icon">
          <Plus size={16} />
        </span>
      </button>
      {isOpen && <div className="gp-acc-a">{answer}</div>}
    </div>
  );
}
