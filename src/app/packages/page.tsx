"use client";

import { useState, useEffect, useRef } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/common/Navbar";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  ChevronDown,
  Download,
} from "lucide-react";
import SocialMediaPlans from "@/components/packages/SocialMediaPlans";
import { whatsappLink } from "@/lib/whatsapp";
import { PageCover, callLink } from "@/components/goods";
import "./packages.css";

const partners = [
  { name: "Flipkart", src: "/images/flipkart.png" },
  { name: "Amazon", src: "/images/amazone.png" },
  { name: "Myntra", src: "/images/myntra.png" },
  { name: "Meta Ads", src: "/images/meta.png" },
  { name: "Google Ads", src: "/images/gads.png" },
  { name: "Shopify", src: "/images/shopify.png" },
];

const repeatedPartners = [...partners, ...partners, ...partners, ...partners];

const performancePlans = [
  {
    id: 1,
    name: "Meta Ads Management",
    price: "9,999",
    suffix: "+ 5% of ad spend",
    budget: "30k to 1 lac",
    points: [
      "Strategy & Planning",
      "Business & Competitor Analysis",
      "Audience Research",
      "Campaign Strategy",
      "Sales Funnel Planning",
      "Media Buying Strategy",
      "Campaign Setup",
      "Meta Pixel Setup",
      "Conversion API Setup",
      "Campaign Structure Design",
      "Audience Creation",
      "Custom & Lookalike Audiences",
      "Optimization",
      "Daily Campaign Monitoring",
      "Budget Optimization",
      "Bid Strategy Optimization",
      "ROAS Optimization",
      "A/B Testing",
      "Creative Strategy",
      "Ad Copywriting",
      "Creative Direction",
      "UGC Strategy",
      "Offer Testing",
      "Performance Analysis",
      "Reporting",
      "Weekly Report",
      "Monthly Performance Report",
      "Strategy Call",
    ],
  },
  {
    id: 2,
    name: "Meta Ads + Shopify",
    price: "19,999",
    suffix: "+ 5% of ad spend",
    budget: "30k to 1 lac",
    points: [
      "Everything in Meta Ads +",
      "Shopify Store Management",
      "Store Audit",
      "Homepage Optimization",
      "Product Page Optimization",
      "Collection Page Optimization",
      "Navigation Improvement",
      "Mobile Optimization",
      "Speed Optimization",
      "Checkout Optimization",
      "Payment Gateway Review",
      "Shipping Configuration",
      "CRO (Conversion Rate Optimization)",
      "Sales Funnel Optimization",
      "Add to Cart Optimization",
      "Checkout Funnel",
      "Trust Badge Placement",
      "Review Integration",
      "Upsell & Cross Sell Strategy",
    ],
  },
  {
    id: 3,
    name: "Shopify Store Management",
    price: "24,999",
    suffix: "(one time)",
    budget: "",
    points: [
      "Store Setup & Management",
      "Store Audit",
      "Theme Optimization",
      "Product Upload",
      "Collection Management",
      "Navigation Setup",
      "Homepage Design Improvements",
      "Mobile Optimization",
      "Conversion Optimization",
      "Product Page CRO",
      "Checkout Optimization",
      "Trust Building Elements",
      "Review Management",
      "Email Capture Setup",
      "Analytics",
      "GA4 Integration",
      "Pixel Integration",
      "Conversion Tracking",
    ],
  },
  {
    id: 4,
    name: "Amazon Store Management",
    price: "14,999",
    suffix: "/mo",
    budget: "",
    points: [
      "Marketplace Audit",
      "Account Health Check",
      "Brand Analysis",
      "Competitor Analysis",
      "Listing Optimization",
      "SEO Title",
      "Bullet Points",
      "Description",
      "Backend Keywords",
      "A+ Content Suggestions",
      "Catalogue Management",
      "Listing Creation",
      "Listing Updates",
      "Variation Management",
      "Inventory Monitoring",
      "Amazon Ads",
      "Sponsored Products",
      "Sponsored Brands",
      "Sponsored Display",
      "Bid Optimization",
      "Search Term Optimization",
      "Growth Strategy",
      "Keyword Ranking Plan",
      "Pricing Strategy",
      "Review Growth Strategy",
    ],
  },
  {
    id: 5,
    name: "Flipkart Store Management",
    price: "9,999",
    suffix: "/mo",
    budget: "",
    points: [
      "Store Audit",
      "Seller Health Check",
      "Listing Audit",
      "Competition Analysis",
      "Listing Optimization",
      "Product SEO",
      "Images Optimization",
      "Description",
      "Keyword Optimization",
      "Ads Management",
      "Sponsored Ads",
      "Campaign Optimization",
      "Keyword Research",
      "Performance Monitoring",
      "Growth Strategy",
      "Pricing Strategy",
      "Inventory Monitoring",
      "Rating Improvement Plan",
    ],
  },
  {
    id: 6,
    name: "Meta Ads + Amazon",
    price: "19,999",
    suffix: "/mo",
    budget: "",
    points: [
      "Everything in Meta Ads +",
      "Everything in Amazon Store Management +",
      "Integration Strategy",
      "Meta to Amazon Funnel",
      "Creative Alignment",
      "Product Scaling Strategy",
      "Bestseller Growth Strategy",
    ],
  },
  {
    id: 7,
    name: "Meta Ads + Flipkart",
    price: "14,999",
    suffix: "/mo",
    budget: "",
    points: [
      "Everything in Meta Ads +",
      "Everything in Flipkart Store Management +",
      "Marketplace Funnel",
      "Traffic Strategy",
      "Conversion Strategy",
      "Scaling Plan",
    ],
  },
  {
    id: 8,
    name: "Meta Ads + Amazon + Shopify",
    price: "19,999",
    suffix: "/mo",
    budget: "",
    points: [
      "✅ Meta Ads",
      "✅ Shopify Management",
      "✅ Amazon Management",
      "Unified Growth System",
      "Multi-Channel Funnel",
      "Customer Journey Mapping",
      "Retargeting Strategy",
      "Cross-Platform Analytics",
      "Revenue Growth Planning",
    ],
  },
  {
    id: 9,
    name: "Meta Ads + Flipkart + Shopify",
    price: "17,999",
    suffix: "/mo",
    budget: "",
    points: [
      "✅ Meta Ads",
      "✅ Shopify",
      "✅ Flipkart",
      "Growth Strategy",
      "Omnichannel Funnel",
      "Conversion Optimization",
      "Retention Strategy",
      "Weekly Growth Review",
    ],
  },
  {
    id: 10,
    name: "Meta Ads + Shopify + Amazon + Flipkart",
    price: "24,999",
    suffix: "/mo",
    budget: "",
    points: [
      "Meta Ads",
      "Shopify",
      "Amazon",
      "Flipkart",
      "Complete Omnichannel Growth",
      "Complete Business Audit",
      "Competitor Analysis",
      "Customer Journey Mapping",
      "Pricing Strategy",
      "Product Profit Analysis",
      "Sales Funnel Design",
      "Growth Roadmap",
      "CRO Strategy",
      "Retention Strategy",
      "Monthly Business Review",
    ],
  },
  {
    id: 11,
    name: "Google Ads Management",
    price: "9,999",
    suffix: "(Depend on budget)",
    budget: "",
    points: [
      "Google Search Ads",
      "Campaign Setup",
      "Keyword Research",
      "Negative Keywords",
      "Ad Copywriting",
      "Shopping Ads",
      "Merchant Center Optimization",
      "Feed Optimization",
      "Product Performance",
      "Performance Management",
      "Conversion Tracking",
      "Bid Optimization",
      "Weekly Reporting",
    ],
  },
  {
    id: 12,
    name: "Google Ads + Meta Ads",
    price: "19,999",
    suffix: "(Depend on budget)",
    budget: "",
    points: [
      "✅ Google Ads",
      "✅ Meta Ads",
      "Cross Platform Strategy",
      "Attribution Planning",
      "Budget Allocation",
      "Audience Sharing",
      "Funnel Optimization",
    ],
  },
  {
    id: 13,
    name: "Google Ads + Meta Ads + Shopify",
    price: "24,999",
    suffix: "(Depend on budget)",
    budget: "",
    points: [
      "Google Ads",
      "Meta Ads",
      "Shopify",
      "Complete D2C Growth",
      "CRO Suite",
      "Customer Journey",
      "Landing Page Strategy",
      "Performance Dashboard",
    ],
  },
  {
    id: 14,
    name: "Google Ads + Meta Ads + Amazon",
    price: "24,999",
    suffix: "(Depend on budget)",
    budget: "",
    points: [
      "Google Ads",
      "Meta Ads",
      "Amazon",
      "Marketplace Scaling",
      "Brand Visibility",
      "Keyword Domination",
      "Sales Growth Strategy",
      "ROAS Optimization",
    ],
  },
  {
    id: 15,
    name: "Google Ads + Meta Ads + Amazon + Flipkart",
    price: "29,999",
    suffix: "(Depend on budget)",
    budget: "",
    points: [
      "Google Ads",
      "Meta Ads",
      "Amazon",
      "Flipkart",
      "Marketplace Growth System",
      "Multi-Marketplace Strategy",
      "Inventory Planning",
      "Revenue Dashboard",
      "Monthly Scaling Plan",
    ],
  },
  {
    id: 16,
    name: "Google Ads + Meta Ads + Amazon + Flipkart + Shopify",
    price: "34,999",
    suffix: "(Depend on budget)",
    budget: "🚀 Complete Growth Engine",
    points: [
      "Phase 1: Complete Business Audit & Market Research",
      "Phase 2: Sales Funnel Design & Content Strategy",
      "Phase 3: Omni-Channel Marketing Operations Management",
      "Phase 4: Retention Marketing & CRO Dashboards",
      "Weekly Optimization Sprints",
      "Monthly Growth Strategy Meeting",
      "Quarterly Business Scaling Plan",
      "⭐ Recommendation (USP Included)",
    ],
  },
];

const fullGrowthPlans = [
  {
    id: 1,
    name: "Startup Creative Plan",
    price: "9,999",
    suffix: "/mo",
    budget: "₹30,000 – ₹75,000/mo",
    points: ["4 Static ads Creatives", "2 carousel ads Creatives"],
  },
  {
    id: 2,
    name: "Growth Creative Plan",
    price: "14,999",
    suffix: "/mo",
    budget: "₹75,000 – ₹1.5L/mo",
    points: ["6 Static ads Creatives", "4 carousel ads Creatives"],
  },
  {
    id: 3,
    name: "Scale Creative Plan",
    price: "Custom",
    suffix: "Contact for pricing",
    budget: "₹1.5L – ₹2L/mo",
    points: [
      "16 Static Creatives",
      "8 Motion Creatives",
      "12 Video Ads",
      "15 Ad Copies",
      "15 Headlines",
      "6 Creative Angles",
      "UGC Script Writing",
      "Hooks & CTA Variations",
      "Monthly Creative Strategy",
    ],
  },
  {
    id: 4,
    name: "Advanced Growth Plan",
    price: "Custom",
    suffix: "Contact for pricing",
    budget: "₹2L – ₹3L/mo",
    points: [
      "20 Static Creatives",
      "10 Motion Creatives",
      "16 Video Ads",
      "20 Ad Copies",
      "8 Creative Angles",
      "4 UGC Scripts",
      "Thumbnail Design",
      "Creative Performance Analysis",
      "Weekly Creative Optimization",
    ],
  },
  {
    id: 5,
    name: "Premium Scale Plan",
    price: "Custom",
    suffix: "Contact for pricing",
    budget: "₹3L – ₹5L/mo",
    points: [
      "25 Static Creatives",
      "12 Motion Creatives",
      "20 Video Ads",
      "10 UGC Concepts",
      "25 Ad Copies",
      "Competitor Ad Library Analysis",
      "Offer Testing",
      "Landing Page Creative Suggestions",
      "Weekly Creative Review",
    ],
  },
  {
    id: 6,
    name: "Business Growth Plan",
    price: "Custom",
    suffix: "Contact for pricing",
    budget: "₹5L – ₹7L/mo",
    points: [
      "30 Static Creatives",
      "15 Motion Creatives",
      "24 Video Ads",
      "12 UGC Concepts",
      "Product Demo Scripts",
      "Creator Briefs",
      "Creative Testing Matrix",
      "Performance Dashboard",
    ],
  },
  {
    id: 7,
    name: "Brand Scale Plan",
    price: "Custom",
    suffix: "Contact for pricing",
    budget: "₹7L – ₹10L/mo",
    points: [
      "35 Static Creatives",
      "18 Motion Creatives",
      "30 Video Ads",
      "15 UGC Scripts",
      "8 Offer Concepts",
      "Hook Library",
      "Monthly Creative Workshop",
    ],
  },
  {
    id: 8,
    name: "Elite Performance Plan",
    price: "Custom",
    suffix: "Contact for pricing",
    budget: "₹10L – ₹15L/mo",
    points: [
      "40 Static Creatives",
      "20 Motion Creatives",
      "35 Video Ads",
      "20 UGC Scripts",
      "Founder Video Concepts",
      "Product Launch Creatives",
      "Influencer Briefs",
      "Creative Performance Dashboard",
    ],
  },
  {
    id: 9,
    name: "Enterprise Creative Plan",
    price: "Custom",
    suffix: "Contact for pricing",
    budget: "₹15L – ₹20L/mo",
    points: [
      "50 Static Creatives",
      "25 Motion Creatives",
      "40 Video Ads",
      "CGI Planning",
      "Premium UGC",
      "Brand Story Videos",
      "Creative Sprint Every Week",
    ],
  },
  {
    id: 10,
    name: "National Brand Plan",
    price: "Custom",
    suffix: "Contact for pricing",
    budget: "₹20L – ₹30L/mo",
    points: [
      "60 Static Creatives",
      "30 Motion Creatives",
      "50 Video Ads",
      "Full UGC Strategy",
      "Campaign Calendar",
      "Seasonal Campaign Planning",
      "Monthly Creative Shoot Planning",
    ],
  },
  {
    id: 11,
    name: "ScaleUp Enterprise",
    price: "Custom",
    suffix: "Contact for pricing",
    budget: "₹30L – ₹50L/mo",
    points: [
      "Unlimited Creative Requests*",
      "Weekly Campaign Concepts",
      "Product Launch Campaigns",
      "CGI Concepts",
      "Premium Video Ads",
      "Multiple Creative Teams",
      "Brand Creative Guidelines",
    ],
  },
  {
    id: 12,
    name: "Unicorn Growth Plan",
    price: "Custom",
    suffix: "Contact for pricing",
    budget: "₹50L – 1Cr/mo",
    points: [
      "Dedicated Creative Team",
      "Dedicated Copywriter",
      "Dedicated Motion Designer",
      "Dedicated Video Editor",
      "Weekly Creative Strategy Meeting",
      "Unlimited Testing Roadmap*",
      "Product Launch Campaigns",
      "Celebrity/Influencer Campaign Concepts",
      "Omni-Channel Creative Strategy",
      "Creative Performance Dashboard",
      "Quarterly Brand Refresh",
    ],
  },
];

const individualServices = [
  {
    name: "Product Listing",
    price: "500",
    suffix: "/ Per SKU",
    description:
      "Professional end-to-end catalogue synchronization, keyword insertion, and compliance mapping across major platforms.",
  },
  {
    name: "A+ Content",
    price: "5,000",
    suffix: "One-time",
    description:
      "Rich media layouts, structured descriptive storytelling modules, and visual brand layouts to boost conversion metrics.",
  },
  {
    name: "Catalogue Design",
    price: "2,500",
    suffix: "One-time",
    description:
      "Symmetric and crisp design indices built to highlight variants, dimensions, specifications, and primary visual hooks.",
  },
  {
    name: "Shopify Landing Page",
    price: "7,500",
    suffix: "One-time",
    description:
      "High-performance framework execution with optimized codebases, custom UI accents, and accelerated checkout funnels.",
  },
  {
    name: "Email Marketing Setup",
    price: "2,500",
    suffix: "Setup fee",
    description:
      "Core architectural automation flows including welcome sequences, abandoned cart triggers, and segmented updates.",
  },
  {
    name: "WhatsApp Automation",
    price: "2,500",
    suffix: "Setup fee",
    description:
      "Instant notification infrastructure including order confirmations, real-time shipment updates, and automated re-engagement utilities.",
  },
  {
    name: "GA4 + GTM Setup",
    price: "10,000",
    suffix: "One-time",
    description:
      "Advanced event measurement layout, cross-domain user tracking, variables schema auditing, and customized web tracking configuration.",
  },
  {
    name: "Meta Pixel + CAPI",
    price: "7,500",
    suffix: "One-time",
    description:
      "Server-side integration to protect data matching signals, tracking attribution logs, and bypass cookies constraints.",
  },
  {
    name: "Google Merchant Center",
    price: "7,500",
    suffix: "One-time",
    description:
      "Product feeds optimization, error resolutions diagnostics, policy configuration compliance, and smart shopping integration.",
  },
  {
    name: "Product Photoshoot",
    price: "Custom",
    suffix: "Based on requirements",
    description:
      "Premium commercial visual productions with creative studio direction, framing rules, and specialized adjustments.",
  },
  {
    name: "UGC Video",
    price: "Custom",
    suffix: "Based on requirements",
    description:
      "Authentic, high-retention vertical assets configured around explicit script angles, natural hooks, and strategic calls to action.",
  },
];

export default function MarketingPricingPage() {
  const [activeTab, setActiveTab] = useState<
    "smm" | "performance" | "full-suite" | "service"
  >("smm");

  const [revenue, setRevenue] = useState<number>(500000);
  const [budget, setBudget] = useState<number>(50000);
  const [estimatedGrowth, setEstimatedGrowth] = useState<string>("₹12.4 Cr");

  const [performanceIndex, setPerformanceIndex] = useState<number>(0);
  const [growthSuiteIndex, setGrowthSuiteIndex] = useState<number>(0);

  const [expandedPerformanceCards, setExpandedPerformanceCards] = useState<
    Record<number, boolean>
  >({});
  const [expandedGrowthCards, setExpandedGrowthCards] = useState<
    Record<number, boolean>
  >({});

  const touchStart = useRef<number>(0);
  const touchEnd = useRef<number>(0);

  useEffect(() => {
    const annualGrowth = revenue * 12 + budget * 8;
    setEstimatedGrowth("₹" + (annualGrowth / 10000000).toFixed(1) + " Cr");
  }, [revenue, budget]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = (type: "perf" | "growth") => {
    if (!touchStart.current || !touchEnd.current) return;
    const distance = touchStart.current - touchEnd.current;
    const isSwipeLeft = distance > 50;
    const isSwipeRight = distance < -50;

    const maxOffset =
      typeof window !== "undefined" && window.innerWidth < 768 ? 1 : 3;

    if (type === "perf") {
      if (isSwipeLeft && performanceIndex < performancePlans.length - maxOffset)
        setPerformanceIndex((p) => p + 1);
      if (isSwipeRight && performanceIndex > 0)
        setPerformanceIndex((p) => p - 1);
    } else {
      if (isSwipeLeft && growthSuiteIndex < fullGrowthPlans.length - maxOffset)
        setGrowthSuiteIndex((g) => g + 1);
      if (isSwipeRight && growthSuiteIndex > 0)
        setGrowthSuiteIndex((g) => g - 1);
    }
    touchStart.current = 0;
    touchEnd.current = 0;
  };

  const isMobile = () =>
    typeof window !== "undefined" && window.innerWidth < 768;

  const renderCarouselHead = (
    index: number,
    setIndex: (n: number) => void,
    total: number,
    label: string,
  ) => {
    const maxOffset = isMobile() ? 1 : 3;
    return (
      <div className="packages-carousel-head">
        <span className="gp-muted">
          Showing {index + 1} -{" "}
          {isMobile() ? index + 1 : Math.min(index + 3, total)} of {total}{" "}
          {label}
        </span>
        <div>
          <button
            onClick={() => index > 0 && setIndex(index - 1)}
            disabled={index === 0}
            className="gz-b gz-b-outline gz-b-icon"
            aria-label="Previous plans"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            onClick={() => index < total - maxOffset && setIndex(index + 1)}
            disabled={index >= total - maxOffset}
            className="gz-b gz-b-outline gz-b-icon"
            aria-label="Next plans"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  };

  const trackTransform = (index: number) =>
    isMobile()
      ? `translateX(-${index * 89}vw)`
      : `translateX(-${index * (100 / 3 + 0.65)}%)`;

  return (
    <>
      <Navbar />

      <div className="goods-page">
        <main>
          <PageCover
            kicker="Trusted by 500+ fast-growing brands"
            breadcrumb="Home / Packages"
            title={
              <>
                Digital Marketing Packages That <em>Actually</em> Grow Your
                Business
              </>
            }
            description="Whether you're a startup, local business, D2C brand, or enterprise, choose a growth package designed to generate leads, increase sales, and maximize ROI."
            clip={3} variant="split"
            primary={{ label: "Get Free Consultation", href: callLink }}
            secondary={{ label: "Compare Packages", href: "#pricing-section" }}
          />

          {/* Trust bar */}
          <section className="gp-section-tight packages-partners" aria-label="Platforms we grow brands on">
            <div className="gp-marquee">
              <div className="gp-marquee-track">
                {repeatedPartners.map((partner, index) => (
                  <Image
                    key={index}
                    src={partner.src}
                    alt={partner.name}
                    width={0}
                    height={0}
                    sizes="200px"
                    className="packages-partner"
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Pricing engine */}
          <section className="gp-section" id="pricing-section">
            <div className="gp-inner">
              <div className="packages-tabs-wrap">
                <div className="gp-tabs" role="tablist">
                  {(
                    [
                      ["smm", "Social Media"],
                      ["performance", "Performance"],
                      ["full-suite", "Growth Suite"],
                      ["service", "Services"],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      role="tab"
                      aria-selected={activeTab === key}
                      onClick={() => setActiveTab(key)}
                      className={activeTab === key ? "active" : ""}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="gp-eyebrow">
                  <Asterisk />
                  Packages
                </div>
                <h2 className="gp-h2 goods-reveal">
                  Choose Your Growth <em>Velocity</em>
                </h2>
                <p className="gp-lead gp-muted" style={{ maxWidth: 560 }}>
                  Flexible plans designed for different stages of business
                  maturity and aggressive scaling goals.
                </p>
              </div>

              {/* SMM tab */}
              {activeTab === "smm" && (
                <div>
                  <SocialMediaPlans />

                  <div className="packages-blocks">
                    <div className="gp-card goods-reveal">
                      <div className="gp-card-num">
                        <span>[01]</span>
                      </div>
                      <h3 style={{ marginBottom: 18 }}>
                        🚀 Client Onboarding Process
                      </h3>
                      <ul className="gp-list">
                        {[
                          "Step 1: 100% Advance Payment",
                          "Step 2: Master Service Agreement (MSA)",
                          "Step 3: Instagram & Facebook Access",
                          "Step 4: Deep Brand & Competitor Discussion",
                          "Step 5: Content Calendar Preparation",
                          "Step 6: Client Approval Loop",
                          "Step 7: Production (Reels, Carousels)",
                          "Step 8: Publishing & Monitoring",
                        ].map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="gp-card gp-card-lime goods-reveal" style={{ transitionDelay: "80ms" }}>
                      <div className="gp-card-num">
                        <span>[02]</span>
                      </div>
                      <h3 style={{ marginBottom: 18 }}>🤝 Why GrowthZee?</h3>
                      <ul className="gp-list">
                        {[
                          "Dedicated Account Manager",
                          "Professional Creative Team",
                          "Monthly Content Strategy",
                          "Consistent Brand Voice",
                          "Premium Design Architecture",
                          "Transparent Workflow Logs",
                          "Business-Focused Approach",
                          "Strict Timely Delivery",
                        ].map((val, idx) => (
                          <li key={idx}>{val}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="gp-card goods-reveal">
                      <div className="gp-card-num">
                        <span>[03]</span>
                      </div>
                      <h3 style={{ marginBottom: 18 }}>
                        ❌ Not Included (Available as Add-ons)
                      </h3>
                      <ul className="gp-list packages-x">
                        {[
                          "Product Photoshoot",
                          "Model Shoot",
                          "UGC Video Production",
                          "Paid Advertising",
                          "Influencer Marketing",
                          "Video Shoot",
                          "Advanced Motion Graphics",
                          "Website Development",
                        ].map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="gp-card gp-card-dark goods-reveal" style={{ transitionDelay: "80ms" }}>
                      <div className="gp-card-num">
                        <span>[04]</span>
                      </div>
                      <h3 style={{ marginBottom: 18 }}>📌 Important Terms</h3>
                      <ul className="packages-terms">
                        <li>100% Advance Payment execution framework.</li>
                        <li>18% GST Applicable uniformly on the invoices.</li>
                        <li>
                          Content Production cycles require explicit Client
                          Approval prior to scheduling updates.
                        </li>
                        <li>
                          Organic growth is scaling systematically dependent
                          on platform algorithms & audience consistency
                          benchmarks.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Performance tab */}
              {activeTab === "performance" && (
                <div>
                  {renderCarouselHead(
                    performanceIndex,
                    setPerformanceIndex,
                    performancePlans.length,
                    "Strategic Channels",
                  )}

                  <div
                    className="packages-carousel"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={() => handleTouchEnd("perf")}
                  >
                    <div
                      className="packages-carousel-track"
                      style={{ transform: trackTransform(performanceIndex) }}
                    >
                      {performancePlans.map((pkg) => {
                        const isOpen = !!expandedPerformanceCards[pkg.id];
                        const renderedPoints = isOpen
                          ? pkg.points
                          : pkg.points.slice(0, 5);
                        const featured = pkg.id === performancePlans.length;

                        return (
                          <div
                            key={pkg.id}
                            className={`gp-card packages-plan ${featured ? "gp-card-dark" : ""}`}
                          >
                            <div className="gp-card-num">
                              <span>Plan {String(pkg.id).padStart(2, "0")}</span>
                              {pkg.budget && (
                                <span className="packages-budget">
                                  ({pkg.budget})
                                </span>
                              )}
                            </div>
                            <h3 style={{ minHeight: 54, marginBottom: 18 }}>
                              {pkg.name}
                            </h3>

                            <ul className="gp-list" style={{ marginBottom: 24 }}>
                              {renderedPoints.map((point, index) => {
                                const strong =
                                  point.startsWith("✅") ||
                                  point.includes("Phase");
                                return (
                                  <li
                                    key={index}
                                    className={strong ? "packages-strong" : ""}
                                  >
                                    {point}
                                  </li>
                                );
                              })}
                            </ul>

                            <div style={{ marginTop: "auto", display: "grid", gap: 14 }}>
                              {pkg.points.length > 5 && (
                                <button
                                  onClick={() =>
                                    setExpandedPerformanceCards((prev) => ({
                                      ...prev,
                                      [pkg.id]: !prev[pkg.id],
                                    }))
                                  }
                                  className={`packages-toggle ${isOpen ? "open" : ""}`}
                                  style={{ marginBottom: 0 }}
                                >
                                  {isOpen ? "Hide Details" : "View Details"}
                                  <ChevronDown />
                                </button>
                              )}
                              <a
                                href={whatsappLink(
                                  `Hi GrowthZee! I'm interested in the ${pkg.name} plan. Please share the next steps.`,
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="gz-b gz-b-default packages-choose"
                              >
                                Choose Plan
                                <ArrowUpRight size={14} />
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="gp-card gp-card-lime packages-includes goods-reveal">
                    <h3 style={{ textAlign: "center", marginBottom: 20 }}>
                      Every Growthzee Performance Plan Includes
                    </h3>
                    <ul className="gp-list">
                      {[
                        "Dedicated Account Manager",
                        "Weekly Performance Report",
                        "Monthly Strategy Call",
                        "Dedicated WhatsApp Support",
                        "Competitor Monitoring",
                        "Performance Dashboard",
                        "Growth Recommendations",
                        "Continuous Optimization",
                      ].map((val, idx) => (
                        <li key={idx}>{val}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Growth Suite tab */}
              {activeTab === "full-suite" && (
                <div>
                  {renderCarouselHead(
                    growthSuiteIndex,
                    setGrowthSuiteIndex,
                    fullGrowthPlans.length,
                    "Ads Creative Plans",
                  )}

                  <div
                    className="packages-carousel"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={() => handleTouchEnd("growth")}
                  >
                    <div
                      className="packages-carousel-track"
                      style={{ transform: trackTransform(growthSuiteIndex) }}
                    >
                      {fullGrowthPlans.map((pkg) => {
                        const isOpen = !!expandedGrowthCards[pkg.id];
                        const renderedPoints = isOpen
                          ? pkg.points
                          : pkg.points.slice(0, 5);

                        return (
                          <div key={pkg.id} className="gp-card packages-plan">
                            <div className="gp-card-num">
                              <span>
                                Creative Plan {String(pkg.id).padStart(2, "0")}
                              </span>
                              <span className="packages-budget">{pkg.budget}</span>
                            </div>
                            <h3 style={{ minHeight: 54, marginBottom: 18 }}>
                              {pkg.name}
                            </h3>

                            <ul className="gp-list" style={{ marginBottom: 24 }}>
                              {renderedPoints.map((point, index) => (
                                <li key={index}>{point}</li>
                              ))}
                            </ul>

                            <div style={{ marginTop: "auto", display: "grid", gap: 14 }}>
                              {pkg.points.length > 5 && (
                                <button
                                  onClick={() =>
                                    setExpandedGrowthCards((prev) => ({
                                      ...prev,
                                      [pkg.id]: !prev[pkg.id],
                                    }))
                                  }
                                  className={`packages-toggle ${isOpen ? "open" : ""}`}
                                  style={{ marginBottom: 0 }}
                                >
                                  {isOpen ? "Hide Details" : "View Details"}
                                  <ChevronDown />
                                </button>
                              )}
                              <button className="gz-b gz-b-outline packages-choose">
                                Select Plan
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="gp-card gp-card-dark packages-includes goods-reveal">
                    <h3 style={{ textAlign: "center", marginBottom: 20 }}>
                      ⭐ Common Deliverables (Every Plan Includes)
                    </h3>
                    <ul className="gp-list">
                      {[
                        "Creative Strategy Session",
                        "Competitor Creative Research",
                        "Meta Ads Creative Optimization",
                        "Copywriting",
                        "Primary Text Generation",
                        "Headlines Exploration",
                        "CTA Variant Testing",
                        "Creative Performance Report",
                      ].map((val, idx) => (
                        <li key={idx}>{val}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Services tab */}
              {activeTab === "service" && (
                <div className="gp-grid gp-grid-3">
                  {individualServices.map((svc, idx) => (
                    <div
                      key={idx}
                      className="gp-card packages-plan goods-reveal"
                      style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
                    >
                      <div className="gp-card-num">
                        <span>Standalone Service</span>
                        <span>[{String(idx + 1).padStart(2, "0")}]</span>
                      </div>
                      <h3>{svc.name}</h3>
                      <p style={{ marginBottom: 24 }}>{svc.description}</p>
                      <button className="gz-b gz-b-outline packages-choose">
                        Book Service
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* ROI calculator */}
          <section className="gp-section gp-gridbg">
            <div className="gp-inner packages-roi">
              <div className="goods-reveal">
                <div className="gp-eyebrow">
                  <Asterisk />
                  ROI calculator
                </div>
                <h2 className="gp-h2">
                  Calculate Your Growth <em>ROI</em>
                </h2>
                <p className="gp-lead gp-muted" style={{ marginBottom: 40 }}>
                  Use our proprietary calculator to estimate the revenue
                  impact of professional marketing at your current scale.
                </p>
                <div style={{ display: "grid", gap: 32 }}>
                  <div>
                    <label>
                      Current Monthly Revenue{" "}
                      <span>
                        ₹<span>{revenue.toLocaleString("en-IN")}</span>
                      </span>
                    </label>
                    <input
                      type="range"
                      min="100000"
                      max="5000000"
                      step="50000"
                      value={revenue}
                      onChange={(e) => setRevenue(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label>
                      Planned Marketing Budget{" "}
                      <span>
                        ₹<span>{budget.toLocaleString("en-IN")}</span>
                      </span>
                    </label>
                    <input
                      type="range"
                      min="15000"
                      max="1000000"
                      step="5000"
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                    />
                  </div>
                </div>
              </div>

              <div className="gp-card gp-card-dark packages-roi-out goods-reveal">
                <div className="gp-card-num" style={{ justifyContent: "center", marginBottom: 0 }}>
                  Estimated 12-Month Growth
                </div>
                <strong>{estimatedGrowth}</strong>
                <div style={{ fontSize: 18, fontWeight: 500 }}>
                  Expected ROI: 4.2x
                </div>
                <div className="packages-bar">
                  <div style={{ width: "75%" }} />
                </div>
                <button className="packages-download">
                  Download Detailed Projection Report
                  <Download size={16} />
                </button>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="access-section">
            <span>Let&apos;s grow</span>
            <h2>
              Ready to Scale
              <br />
              <em>Your Business?</em>
            </h2>
            <p>
              Stop guessing and start growing. Our team of specialists is
              ready to build your customized high-performance growth engine.
            </p>
            <div className="packages-cta-actions">
              <a
                href={callLink}
                target="_blank"
                rel="noopener noreferrer"
                className="gz-b gz-b-default"
              >
                Get Your Free Growth Audit
                <ArrowUpRight />
              </a>
              <a href="/portfolio" className="gz-b gz-b-outline">
                View Success Stories
                <ArrowUpRight />
              </a>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </>
  );
}
