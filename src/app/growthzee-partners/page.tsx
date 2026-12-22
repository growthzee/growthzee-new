"use client";

import Navbar from "@/common/Navbar";
import Footer from "@/components/Footer";
import { GoodsCta, PageCover, callLink } from "@/components/goods";
import {
  ArrowUpRight,
  Asterisk,
  Ban,
  BarChart3,
  Clapperboard,
  Filter,
  Gavel,
  LayoutDashboard,
  Lightbulb,
  Package,
  Palette,
  Rocket,
  ArrowLeftRight,
  ShoppingCart,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from "lucide-react";

const executionSteps = [
  {
    step: "01",
    title: "Deep-Dive Brand Audit",
    tagline: "Validation Path",
    description:
      "We thoroughly evaluate your unit economics, historical ad attribution metrics, conversion health logs, and inventory pipelines to calculate baseline velocity projections.",
    icon: BarChart3,
  },
  {
    step: "02",
    title: "Tech Stack & Pixel Sync",
    tagline: "Data Matching Core",
    description:
      "Our core developers integrate server-side tracking pipelines, Meta Conversions API (CAPI), and clean Google Analytics 4 mapping schemas to securely lock down attribution values.",
    icon: ArrowLeftRight,
  },
  {
    step: "03",
    title: "Omnichannel Scale Setup",
    tagline: "Ecosystem Run",
    description:
      "Our creative and media-buying sprint squads deploy full creative strategies, high-retention vertical UGC hooks, and target funnel structures across primary performance channels.",
    icon: Rocket,
  },
  {
    step: "04",
    title: "Automated Profit Split",
    tagline: "Shared Alignment",
    description:
      "No fixed bills. At the close of each accounting month cycle, we process mutual calculations matching your net revenue sheets directly against our tier matrix.",
    icon: Wallet,
  },
];

const launchPartnerInclusions: { title: string; icon: LucideIcon; items: string[]; footer?: string }[] = [
  {
    title: "Performance Marketing",
    icon: TrendingUp,
    items: [
      "Meta Ads Strategy & Planning",
      "Campaign Structure Design",
      "Audience Research",
      "Campaign Setup & Launch",
      "Daily Campaign Monitoring",
      "Budget Optimization",
      "ROAS Optimization",
      "Performance Analysis",
      "Monthly Growth Strategy",
    ],
  },
  {
    title: "Shopify Growth",
    icon: ShoppingCart,
    items: [
      "Shopify Store Audit",
      "Shopify Store Optimization",
      "Homepage Optimization",
      "Product Page Optimization",
      "Sales Funnel Design",
      "Checkout Optimization",
      "Conversion Rate Optimization (CRO)",
      "Customer Journey Optimization",
    ],
  },
  {
    title: "Sales Funnel Strategy",
    icon: Filter,
    items: [
      "Meta Ads Funnel Design",
      "Shopify Sales Funnel Design",
      "Customer Journey Mapping",
      "Retargeting Funnel",
      "Upsell Strategy",
      "Cross-Sell Strategy",
    ],
  },
  {
    title: "Creative Strategy & Ad Design",
    icon: Palette,
    items: [
      "Monthly Creative Planning",
      "Performance Ad Creatives",
      "Ad Copywriting",
      "Offer Planning",
      "Creative Testing",
      "Hook Strategy",
      "Landing Page Creative Suggestions",
    ],
    footer:
      "Creative quantity is not fixed. The number of creatives will be planned based on your monthly advertising budget, campaign objectives, and business growth targets.",
  },
  {
    title: "Amazon Growth Management",
    icon: Package,
    items: [
      "Amazon Store & Seller Central Management",
      "Account Health, Buy Box & Inventory Monitoring",
      "Listing SEO Optimization (Title, Bullet Points, Description, Backend Terms)",
      "Amazon PPC Management (Sponsored Products, Bid & Search Term Optimization)",
      "Catalog Management & Suppressed Listing Resolution",
      "Keyword Research & Competitor Analysis",
      "Product Ranking Strategy & Sales Growth Planning",
    ],
  },
  {
    title: "Marketplace & UGC Support",
    icon: Clapperboard,
    items: [
      "Up to 10 Active SKUs Marketplace Support",
      "Amazon Listing Support & Performance Monitoring",
      "Research & Shortlist Relevant UGC Creators & Influencers",
      "Share Contact Details & Coordinate Initial Introductions",
    ],
    footer:
      "Note: GrowthZee's responsibility is limited to creator discovery, shortlisting, and introductions. Commercial discussions, pricing negotiations, contracts, product dispatch, and payments will be handled directly between the client and the creator.",
  },
  {
    title: "Business Growth Planning",
    icon: Lightbulb,
    items: [
      "Competitor Analysis",
      "Market Positioning",
      "Product Profitability Analysis",
      "Pricing Strategy",
      "Monthly Business Review",
      "Quarter Roadmap",
    ],
  },
  {
    title: "Reporting & Dedicated Support",
    icon: LayoutDashboard,
    items: [
      "Monthly Performance Report & Review Meeting",
      "Quarterly Business Growth Report & Recommendations",
      "Dedicated Account Manager Assistance",
      "WhatsApp, Email & Priority Support",
    ],
  },
];

const notIncluded = [
  "Product Photography & Shoots",
  "A+ Content & Brand Store Design",
  "CGI & 3D Product Videos",
  "Logo, Trademark & Branding",
  "Custom Shopify App Code",
  "Influencer / UGC Payout Costs",
];

export default function PartnerProgramPage() {
  return (
    <div className="goods-page">
      <Navbar />

      <main>
        <PageCover
          kicker="GrowthZee Launch Partner™ (Plan A)"
          breadcrumb="Growthzee Partners"
          title={
            <>
              End-to-End Performance Marketing <em>& eCommerce Growth Program</em>
            </>
          }
          description="Built for Startup D2C Brands & Emerging eCommerce Businesses looking to scale profitably without heavy traditional agency retainer loads."
          clip={5} variant="split"
          primary={{ label: "Check Plan Scope", href: "#inclusions" }}
          secondary={{ label: "Partnership Model", href: "#revenue-model" }}
        />

        {/* Onboarding Framework Flow */}
        <section id="onboarding-framework" className="gp-section">
          <div className="gp-inner">
            <div className="gp-head gp-head-center goods-reveal">
              <span className="gp-eyebrow"><Asterisk /> Ecosystem Operational Flow</span>
              <h2 className="gp-h2">Our Onboarding <em>Strategy Blueprint</em></h2>
              <p className="gp-lead">
                From code synchronization to baseline scaling run sprints, here is how we align variables with your brand.
              </p>
            </div>
            <div className="gp-grid gp-grid-4">
              {executionSteps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <article key={step.step} className="gp-card goods-reveal" style={{ transitionDelay: `${idx * 80}ms` }}>
                    <div className="gp-card-num">
                      <span>[{step.step}] {step.tagline}</span>
                      <span className="gp-card-icon"><Icon size={18} /></span>
                    </div>
                    <h3 className="gp-h3">{step.title}</h3>
                    <p className="gp-muted">{step.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Core Program Inclusions */}
        <section id="inclusions" className="gp-section gp-dark">
          <div className="gp-inner">
            <div className="gp-head gp-head-center goods-reveal">
              <span className="gp-eyebrow"><Asterisk /> Plan A scope</span>
              <h2 className="gp-h2">Complete <span className="gp-tilt">Execution</span> Matrix</h2>
              <p className="gp-lead">
                Every operational growth engine metric required to build your brand is natively packed into Plan A.
              </p>
            </div>
            <div className="gp-grid gp-grid-3">
              {launchPartnerInclusions.map((inclusion, idx) => {
                const Icon = inclusion.icon;
                return (
                  <article
                    key={inclusion.title}
                    className="gp-card goods-reveal"
                    style={{ transitionDelay: `${(idx % 3) * 80}ms`, display: "flex", flexDirection: "column" }}
                  >
                    <div className="gp-card-num">
                      <span>[{String(idx + 1).padStart(2, "0")}]</span>
                      <span className="gp-card-icon"><Icon size={18} /></span>
                    </div>
                    <h3 className="gp-h3" style={{ marginBottom: 20 }}>{inclusion.title}</h3>
                    <ul className="gp-list" style={{ flexGrow: 1 }}>
                      {inclusion.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {inclusion.footer && (
                      <p
                        className="gp-muted"
                        style={{ fontSize: 12, lineHeight: 1.6, marginTop: 20, paddingTop: 16, borderTop: "1px solid color-mix(in oklab, currentColor 15%, transparent)" }}
                      >
                        {inclusion.footer}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Fair Usage Policy & Non-Inclusions */}
        <section className="gp-section gp-gridbg">
          <div className="gp-inner gp-grid gp-grid-2">
            <div className="gp-card goods-reveal">
              <h3 className="gp-h3" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <span className="gp-card-icon"><Gavel size={18} /></span>
                📌 Fair Usage Policy
              </h3>
              <ul className="gp-list">
                <li><span>Includes <strong>Up to 10 Active SKUs</strong> portfolio maintenance scope mapping.</span></li>
                <li>
                  <span>
                    Connect tracking for <strong>1 Shopify Store</strong>, <strong>1 Amazon Seller</strong>, and{" "}
                    <strong>1 Meta Ads Account</strong>.
                  </span>
                </li>
                <li>Creative distribution mapped directly into media spend volume run scopes.</li>
              </ul>
              <p className="gp-muted" style={{ fontSize: 12, fontStyle: "italic", marginTop: 20 }}>
                * Additional store instances or extended custom SKU limits require a distinct commercial proposal expansion update path.
              </p>
            </div>

            <div className="gp-card gp-card-dark goods-reveal" style={{ transitionDelay: "80ms" }}>
              <h3 className="gp-h3" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <span className="gp-card-icon"><Ban size={18} /></span>
                ❌ Not Included (Available as Add-ons)
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {notIncluded.map((item) => (
                  <span key={item} className="gp-pill">{item}</span>
                ))}
                <span className="gp-pill gp-pill-active">Active Live Client Advertising Budget</span>
              </div>
            </div>
          </div>
        </section>

        {/* Performance Growth Partnership Model */}
        <section id="revenue-model" className="gp-section">
          <div className="gp-inner">
            <div className="gp-head gp-head-center goods-reveal">
              <span className="gp-eyebrow"><Asterisk /> Stage 2 Scaled Upgrade</span>
              <h2 className="gp-h2">Performance Growth <em>Partnership Model</em></h2>
              <p className="gp-lead">
                Once your brand achieves ₹3,00,000+ Monthly Revenue, your plan automatically upgrades to our zero-fixed-fee model.
              </p>
            </div>

            <div className="gp-grid gp-grid-2" style={{ marginBottom: 20 }}>
              <div className="gp-card gp-card-lime goods-reveal">
                <div className="gp-card-num"><span>Monthly Investment</span></div>
                {/* <h3 className="gp-h3">₹19,999 + 18% GST / Month</h3> */}
                <p>
                  Valid until your brand achieves ₹3,00,000 in Monthly Revenue. Once crossing consistently, your plan
                  automatically transitions to our Performance Growth Partnership Model.
                </p>
              </div>
              <div className="gp-card goods-reveal" style={{ transitionDelay: "80ms" }}>
                <div className="gp-card-num"><span>Best For</span></div>
                <ul className="gp-list" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
                  <li>Startup D2C Brands</li>
                  <li>Shopify eCommerce</li>
                  <li>Amazon Sellers</li>
                  <li>Up to 10 Active SKUs</li>
                </ul>
              </div>
            </div>

            <div className="gp-grid gp-grid-3">
              <div className="gp-card goods-reveal">
                <div className="gp-card-num"><span>[01] Partnership Fee</span></div>
                {/* <strong className="gp-h2">3.5%</strong> */}
                <p className="gp-muted">Calculated cleanly off total monthly net revenue metrics (GST Included).</p>
              </div>
              <div className="gp-card goods-reveal" style={{ transitionDelay: "80ms" }}>
                <div className="gp-card-num"><span>[02] Settlement Policy</span></div>
                <h3 className="gp-h3">Monthly Settlement</h3>
                <p className="gp-muted">
                  Revenue settlement will be completely evaluated and finalized on the last calendar day of every single month.
                </p>
              </div>
              <div className="gp-card goods-reveal" style={{ transitionDelay: "160ms" }}>
                <div className="gp-card-num"><span>[03] Invoice Reconciliation</span></div>
                <h3 className="gp-h3">Post-Reconciliation</h3>
                <p className="gp-muted">
                  Monthly invoices will be generated and issued right after revenue reconciliation is completed.
                </p>
              </div>
            </div>

            <div className="gp-card gp-card-dark goods-reveal" style={{ marginTop: 20, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
              <div style={{ maxWidth: 760 }}>
                <span className="gp-eyebrow"><Asterisk /> ⭐ The GrowthZee Promise</span>
                <h3 className="gp-h3">We Operate Natively as Your Embedded Growth Partner</h3>
                <p className="gp-muted">
                  At GrowthZee, we don&apos;t function like traditional segmented agencies. We integrate Performance
                  Marketing, Shopify Architecture CRO, Amazon Operations Management, Ad Scripting Visual Strategy, and
                  Corporate Unit Economics Analysis into a singular execution system explicitly focused on sustainable
                  scaling velocity metrics.
                </p>
              </div>
              <a href={callLink} target="_blank" rel="noopener noreferrer" className="gz-b gz-b-default">
                Apply For Blueprint Audit
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        <GoodsCta title="Grow with an embedded" accent="growth partner." />
      </main>
      <Footer />
    </div>
  );
}
