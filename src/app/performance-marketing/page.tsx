"use client";

import Navbar from "@/common/Navbar";
import Footer from "@/components/Footer";
import { GoodsCta, PageCover, callLink } from "@/components/goods";
import {
  ArrowUpRight,
  Asterisk,
  BarChart3,
  DollarSign,
  MousePointerClick,
  PieChart,
  Plus,
  Quote,
  Search,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useState } from "react";

// --- Data Specific to Performance Marketing ---

const offerings = [
  {
    title: "PPC Management",
    description:
      "We use targeted Google Ads to get quality leads without spending much. Being among the best digital marketing teams, we ensure your ads actually work.",
    icon: <MousePointerClick size={20} />,
  },
  {
    title: "Paid Social Advertising",
    description:
      "Build your name across Meta, or LinkedIn using smart, imaginative ads. We handle your online promotion so you can grab more buyers - our crew knows what works from real results.",
    icon: <Target size={20} />,
  },
  {
    title: "Conversion Rate Optimization",
    description:
      "More traffic is not enough — it must convert. We improve your landing pages and user experience so your business gets better ROI with expert digital marketing services.",
    icon: <TrendingUp size={20} />,
  },
  {
    title: "Retargeting Strategies",
    description:
      "We get missing visitors back, then make them regular buyers. That’s why people choose us over others for online marketing.",
    icon: <Zap size={20} />,
  },
  {
    title: "Analytics & Attribution",
    description:
      "Track your performance with clear reporting. As a leading digital marketing company, we help you understand where your money goes and what brings the best results.",
    icon: <PieChart size={20} />,
  },
];

const benefits = [
  "We maximize your ROAS with smart, data-driven strategies.",
  "Real-time dashboards for full transparency.",
  "Continuous creative testing for better performance.",
  "Multi-channel tracking to find what truly works.",
  "Focus on real revenue — not vanity metrics.",
];

const faqs = [
  {
    question: "What is the minimum budget required?",
    answer:
      "We work with flexible budgets. Our team suggests the best plan based on your goals, making us one of the best digital marketing companies for all business sizes.",
  },
  {
    question: "How much cash do you need at least?",
    answer:
      "We handle different budget needs. So our crew picks a smart strategy that fits your targets - proving we’re a top pick among online digital  marketing firms no matter how big or small your company is.",
  },
  {
    question: "What’s the timeframe for noticing changes?",
    answer:
      "Many customers notice changes after about two to four weeks - it really depends on the tool they use and their approach.",
  },
  {
    question: "Are you making the ads?",
    answer:
      "Yes. Our best digital marketing  company includes sharp ads designed to boost your results - because they’re built to convert more visitors into customers.",
  },
  {
    question: "What systems can you work on?",
    answer:
      "We run ads on Google - like Search, Shopping, or YouTube - not to mention Meta platforms such as Facebook and Instagram, plus also LinkedIn; basically all channels a strong best digital marketing team would cover.",
  },
];

const processSteps = [
  {
    title: "Audit & Opportunity Analysis",
    description:
      "We look at your old results, cut the useless spending on ads - then spot fast ways to grow. That’s why folks rely on us when picking an best digital marketing services.",
    icon: <Search size={18} />,
  },
  {
    title: "Strategy & Setup",
    description:
      "We build a full marketing plan, connect tracking tools, then design visuals that grab attention. By doing things this way, we make sure our digital efforts actually work and bring real outcomes.",
    icon: <Target size={18} />,
  },
  {
    title: "Launch & Optimization",
    description:
      "We kick off your campaigns, check results every day - then tweak bids and ads to cut costs while boosting returns, exactly what a best digital marketing company would do.",
    icon: <Zap size={18} />,
  },
  {
    title: "Scale & Dominate",
    description:
      "When your ads start working, we boost them fast - still keeping profits safe through sharp online marketing moves.",
    icon: <BarChart3 size={18} />,
  },
];

const testimonials = [
  {
    quote:
      "We wasted thousands on ads before GrowthZee. Within 3 months, they tripled our ROAS and helped us scale to 7-figures.",
    author: "James Wilson",
    role: "Founder, EcomPro",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80",
  },
  {
    quote:
      "Their reporting is unmatched. I finally know exactly which ads are driving profit. The team is proactive and brilliant.",
    author: "Elena Rodriguez",
    role: "CMO, TechStart",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80",
  },
  {
    quote:
      "From Google Shopping to Facebook Retargeting, they handle it all perfectly. Our acquisition costs dropped by 40%.",
    author: "David Kim",
    role: "CEO, UrbanWear",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80",
  },
];

const recentWork = [
  {
    title: "Fitness Brand Scale-Up",
    category: "Meta Ads",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
    result: "4.5x ROAS • $1.2M Revenue Generated",
  },
  {
    title: "SaaS Lead Gen",
    category: "Google Ads",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    result: "-35% CPA • 200+ Qualified Leads/Mo",
  },
  {
    title: "Home Decor E-comm",
    category: "Multi-Channel",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&w=800&q=80",
    result: "6x ROAS • 150% YoY Growth",
  },
];

const platforms = ["Google Ads", "Meta Ads", "LinkedIn Ads", "YouTube Ads"];

export default function PerformanceMarketing() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <div className="goods-page">
      <Navbar />

      <main>
        <PageCover
          kicker="Performance Marketing"
          breadcrumb="Services / Performance Marketing"
          title={
            <>
              Scale your revenue with <em>precision ads.</em>
            </>
          }
          description="Quit tossing cash at ads that never pay off. We make sure each rupee you spend on ads brings real returns - using smart, number-backed methods that actually work. On top of Google Ads, we handle Meta, YouTube - our crew sets up ads, tweaks them regularly, so you see steady results that can grow with your business."
          clip={3} variant="inline"
          primary={{ label: "Get a Free Audit", href: callLink }}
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

        {/* ROI Focused */}
        <section className="gp-section gp-dark">
          <div className="gp-inner gp-split">
            <div className="goods-reveal">
              <span className="gp-eyebrow"><Asterisk /> Why choose us</span>
              <h2 className="gp-h2">
                <DollarSign size={44} style={{ display: "inline", verticalAlign: "middle", color: "var(--goods-lime)" }} /> ROI{" "}
                <span className="gp-tilt">Focused</span>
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
                We don&apos;t just promise growth; we prove it. Check out some of our recent wins.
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

        {/* Platforms */}
        <section className="family-section">
          <div className="family-heading goods-reveal">
            <h2>
              Ad Platforms
              <br />
              We Master<span>✳</span>
            </h2>
            <p>We optimize ad spend across the most profitable channels for your business.</p>
          </div>
          {[0, 1].map((row) => (
            <div className={`family-marquee family-row-${row}`} key={row}>
              <div className="family-track">
                {Array.from({ length: 4 }, (_, repeat) =>
                  platforms.map((name, i) => (
                    <span className="family-person" key={`${repeat}-${name}`}>
                      <span className={`family-avatar avatar-${i % 4}`}>
                        {name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </span>
                      {name}
                      <ArrowUpRight size={14} />
                    </span>
                  )),
                )}
              </div>
            </div>
          ))}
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
          title="Ready to scale"
          accent="profitably?"
          text="Let's analyze your current campaigns and find hidden revenue opportunities."
          action={{ label: "Start Scaling Now", href: callLink }}
        />
      </main>
      <Footer />
    </div>
  );
}
