"use client";

import Navbar from "@/common/Navbar";
import Footer from "@/components/Footer";
import { GoodsCta, PageCover, callLink } from "@/components/goods";
import {
  Asterisk,
  BarChart3,
  Filter,
  MessageSquare,
  Plus,
  Quote,
  Search,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";

// --- Data ---

const offerings = [
  {
    title: "Funnel Planning",
    description:
      "Landing page + funnel planning for each offer to ensure maximum conversion rates from click to lead.",
    icon: <Target size={20} />,
  },
  {
    title: "Meta Ads (Lead Gen)",
    description:
      "High-converting Lead & Conversion campaigns optimized for instant forms and direct WhatsApp inquiries.",
    icon: <MessageSquare size={20} />,
  },
  {
    title: "Google Search Ads",
    description:
      "Capture high-intent traffic searching for your exact services. We target keywords that drive qualified appointments.",
    icon: <Search size={20} />,
  },
  {
    title: "Lead Quality Filtering",
    description:
      "Automated filters and qualification steps to ensure your sales team only speaks to serious prospects.",
    icon: <Filter size={20} />,
  },
  {
    title: "Weekly Optimization",
    description:
      "Constant monitoring of CPL (Cost Per Lead), lead quality, and appointment booking rates to improve ROI.",
    icon: <TrendingUp size={20} />,
  },
];

const benefits = [
  "High-intent, qualified leads ready to buy.",
  "Seamless CRM & Google Sheets integration.",
  "Lower Cost Per Lead (CPL) over time.",
  "Automated lead nurturing workflows.",
  "Real-time performance dashboards.",
];

const faqs = [
  {
    question: "What industries do you specialize in?",
    answer:
      "We specialize in high-ticket niches such as Real Estate, Financial Services, Coaching/Consulting, Solar, and Home Improvement services.",
  },
  {
    question: "Do you guarantee lead quality?",
    answer:
      "Yes. We don't just focus on volume; we implement qualification steps (custom questions, OTP verification) to ensure you get leads that actually pick up the phone.",
  },
  {
    question: "How do I receive my leads?",
    answer:
      "We integrate directly with your CRM (HubSpot, Salesforce, Gohighlevel) or provide a real-time Google Sheet that updates instantly when a lead comes in.",
  },
  {
    question: "What is the recommended budget?",
    answer:
      "For high-ticket lead gen, we recommend a starting ad spend of at least $1,500-$3,000/month to generate sufficient volume for optimization.",
  },
];

const processSteps = [
  {
    title: "Offer & Funnel Audit",
    description:
      "We analyze your current offer and landing pages to identify friction points and conversion gaps.",
    icon: <Search size={18} />,
  },
  {
    title: "Campaign Setup & Tracking",
    description:
      "Building the campaigns on Meta/Google and setting up robust pixel/server-side tracking for accurate attribution.",
    icon: <Target size={18} />,
  },
  {
    title: "Launch & Lead Flow",
    description:
      "Campaigns go live. Leads start flowing into your CRM/Sheets instantly for your sales team to action.",
    icon: <Zap size={18} />,
  },
  {
    title: "Quality Loop Optimization",
    description:
      "We review feedback from your sales team on lead quality and adjust targeting/creative to improve the close rate.",
    icon: <BarChart3 size={18} />,
  },
];

const testimonials = [
  {
    quote:
      "We went from chasing cold leads to having a calendar full of qualified appointments. GrowthZee's real estate funnel is a game changer.",
    author: "Michael Torres",
    role: "Director, Prestige Realty",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
  },
  {
    quote:
      "The lead quality is night and day compared to our previous agency. We closed 3 deals in the first month alone.",
    author: "Sarah Jenkins",
    role: "Founder, Elite Coaching",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&q=80",
  },
  {
    quote:
      "They integrated everything with our HubSpot perfectly. Automation saves us 20 hours a week on manual follow-ups.",
    author: "David Chen",
    role: "VP Sales, FinTech Solutions",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
  },
];

const recentWork = [
  {
    title: "Luxury Real Estate",
    category: "Meta & Google Ads",
    image:
      "https://images.unsplash.com/photo-1600596542815-2a4d9fdb52b9?auto=format&fit=crop&w=800&q=80",
    result: "38 Qualified Bookings/Mo • $5M+ Pipeline Value",
  },
  {
    title: "High-Ticket Consulting",
    category: "Funnel + Ads",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
    result: "15x ROAS • Automated Webinar Funnel",
  },
  {
    title: "Solar Installation",
    category: "Lead Generation",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    result: "$35 CPL • 120 Leads/Month",
  },
];

// --- Main Component ---

export default function LeadGeneration() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <div className="goods-page">
      <Navbar />

      <main>
        <PageCover
          kicker="Lead Generation"
          breadcrumb="Services / Lead Generation"
          title={
            <>
              High-Intent Leads for <em>High-Ticket Sales.</em>
            </>
          }
          description="High-intent, qualified leads for real estate and other high-ticket services using Meta and Google ads. We fill your pipeline with prospects ready to buy."
          clip={0} variant="browser"
          primary={{ label: "Fill My Pipeline", href: callLink }}
          secondary={{ label: "View Case Studies", href: "/portfolio" }}
        />

        {/* Capabilities */}
        <section className="gp-section">
          <div className="gp-inner">
            <div className="gp-head goods-reveal">
              <div>
                <span className="gp-eyebrow"><Asterisk /> What we do</span>
                <h2 className="gp-h2">Our <em>Capabilities</em></h2>
              </div>
            </div>
            <div className="gp-grid gp-grid-3">
              {offerings.map((item, idx) => (
                <article key={item.title} className="gp-card goods-reveal" style={{ transitionDelay: `${idx * 80}ms` }}>
                  <div className="gp-card-num">
                    <span>[{String(idx + 1).padStart(2, "0")}]</span>
                    <span className="gp-card-icon">{item.icon}</span>
                  </div>
                  <h3 className="gp-h3">{item.title}</h3>
                  <p className="gp-muted">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Quality Over Quantity */}
        <section className="gp-section gp-dark">
          <div className="gp-inner gp-split">
            <div className="goods-reveal">
              <span className="gp-eyebrow"><Asterisk /> Why choose us</span>
              <h2 className="gp-h2">
                <Users size={44} style={{ display: "inline", verticalAlign: "middle", color: "var(--goods-lime)" }} /> Quality Over{" "}
                <span className="gp-tilt">Quantity</span>
              </h2>
            </div>
            <ul className="gp-list goods-reveal">
              {benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section className="gp-section gp-gridbg">
          <div className="gp-inner">
            <div className="gp-head goods-reveal">
              <div>
                <span className="gp-eyebrow"><Asterisk /> How it works</span>
                <h2 className="gp-h2">Our <em>Process</em></h2>
              </div>
            </div>
            <div className="gp-grid gp-grid-4">
              {processSteps.map((step, idx) => (
                <article key={step.title} className="gp-card goods-reveal" style={{ transitionDelay: `${idx * 80}ms` }}>
                  <div className="gp-card-num">
                    <span>[{String(idx + 1).padStart(2, "0")}]</span>
                    <span className="gp-card-icon">{step.icon}</span>
                  </div>
                  <h3 className="gp-h3">{step.title}</h3>
                  <p className="gp-muted">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="gp-section">
          <div className="gp-inner">
            <div className="gp-head gp-head-center goods-reveal">
              <span className="gp-eyebrow"><Asterisk /> Recent wins</span>
              <h2 className="gp-h2">Results That <em>Speak</em></h2>
              <p className="gp-lead">
                Real estate, coaching, and high-ticket services. We deliver pipelines, not just leads.
              </p>
            </div>
            <div className="gp-grid gp-grid-3">
              {recentWork.map((work, idx) => (
                <div key={work.title} className="gp-media-card goods-reveal" style={{ transitionDelay: `${idx * 80}ms` }}>
                  <img src={work.image} alt={work.title} loading="lazy" />
                  <div className="gp-media-caption">
                    <div>
                      <h3>{work.title}</h3>
                      <p>{work.result}</p>
                    </div>
                    <span className={`product-tag ${idx % 2 ? "staff-tag" : ""}`}>{work.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="gp-section gp-dark">
          <div className="gp-inner">
            <div className="gp-head gp-head-center goods-reveal">
              <span className="gp-eyebrow"><Asterisk /> In their words</span>
              <h2 className="gp-h2">Client <em>Feedback</em></h2>
            </div>
            <div className="gp-grid gp-grid-3">
              {testimonials.map((t, idx) => (
                <figure key={t.author} className="gp-card goods-reveal" style={{ transitionDelay: `${idx * 80}ms`, display: "flex", flexDirection: "column", gap: 24 }}>
                  <Quote size={28} style={{ color: "var(--goods-lime)" }} />
                  <blockquote className="gp-lead" style={{ fontSize: 17 }}>&quot;{t.quote}&quot;</blockquote>
                  <figcaption style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 14 }}>
                    <img src={t.avatar} alt={t.author} style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover" }} />
                    <div>
                      <strong style={{ fontWeight: 600 }}>{t.author}</strong>
                      <p className="gp-muted" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: ".06em" }}>{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="gp-section">
          <div className="gp-inner" style={{ maxWidth: 900 }}>
            <div className="gp-head gp-head-center goods-reveal">
              <span className="gp-eyebrow"><Asterisk /> FAQ</span>
              <h2 className="gp-h2">Frequently Asked <em>Questions</em></h2>
            </div>
            <div className="goods-reveal">
              {faqs.map((faq, index) => (
                <div key={faq.question} className={`gp-acc-item ${openFaqIndex === index ? "open" : ""}`}>
                  <button
                    className="gp-acc-q"
                    aria-expanded={openFaqIndex === index}
                    onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  >
                    {faq.question}
                    <span className="gp-acc-icon"><Plus size={16} /></span>
                  </button>
                  {openFaqIndex === index && <p className="gp-acc-a">{faq.answer}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoodsCta
          eyebrow="Let's talk"
          title="Ready to fill your"
          accent="calendar?"
          text="Let's build a predictable lead generation engine for your business."
          action={{ label: "Start Generating Leads", href: callLink }}
        />
      </main>
      <Footer />
    </div>
  );
}
