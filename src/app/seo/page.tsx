"use client";

import Navbar from "@/common/Navbar";
import Footer from "@/components/Footer";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  CheckCircle2,
  FileText,
  Globe,
  Layers,
  LayoutGrid,
  MapPin,
  MousePointer2,
  Plus,
  ShieldAlert,
  Target,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { PageCover, ReferenceMedia, callLink } from "@/components/goods";
import "./seo.css";

// --- Data ---
const seoServices = [
  {
    title: "Technical SEO",
    desc: "Google won't list pages it can't understand. We handle all the hidden stuff - like speed, how well bots can scan your site, getting pages into search results, key loading metrics, structured data tweaks, broken bits, or anything else messing with your tech foundation. Your base gets set up for search engines.",
    icon: <LayoutGrid className="w-6 h-6" />,
    stat: "+40% FASTER CRAWLING & INDEXING",
  },
  {
    title: "Keyword Research & Strategy",
    desc: "Figuring out what people search for sets you up for success. Picking smart terms gives your site a real shot at standing out. We pinpoint what buyers are really looking up - keywords that drive sales, not just clicks - using smart targeting instead of guesswork. Next, every keyword gets linked to the best page - boosting rankings while driving results through smart connections instead.",
    icon: <Target className="w-6 h-6" />,
    stat: "TOP 3 RANKINGS FOR TARGET KEYWORDS",
  },
  {
    title: "Content Authority",
    desc: "We create stuff that Google believes plus people enjoy.Facts-based, detailed content that pulls in links, keeps readers longer - also helps you stand out in your field.",
    icon: <FileText className="w-6 h-6" />,
    stat: "3× MORE ORGANIC TRAFFIC",
  },
  {
    title: "Authority Building",
    desc: "True connections. Also real pathways. We get top-tier backlinks from trusted, niche-related sites - never using shady methods, private networks, or quick fixes. Instead, solid online credibility.",
    icon: <Layers className="w-6 h-6" />,
    stat: "HIGH DR, HIGH TRUST BACKLINKS",
  },
];

const rankingProcess = [
  {
    step: "01",
    title: "The Audit",
    text: "We kick things off with a full site check - spotting tech hiccups, weak content, link quality, alongside rival strategies. That way, we map out exactly how to boost your position using smart online tactics.",
  },
  {
    step: "02",
    title: "The Fix",
    text: "Then we tackle whatever’s slowing your site down. Speed gets boosted, layout becomes clearer, visitors enjoy it more, while smart backend tweaks make search engines happy.",
  },
  {
    step: "03",
    title: "The Content",
    text: "Next up, we craft solid content aimed at ranking well. Whether it’s blog posts or service sections, each one lines up with what users are searching for - helping you get seen easier.",
  },
  {
    step: "04",
    title: "The Surge",
    text: "Finding better spots online starts by boosting your links, growing trust, or pushing visibility where it counts. Each step moves your site off page two - into the top spot - and keeps it showing up.",
  },
];

const faqs = [
  {
    question: "How long does it take to see results?",
    answer:
      "SEO is a marathon, not a sprint. Technical fixes often show impact in 2-4 weeks. Significant rankings and traffic growth typically typically ramp up between months 3-6 as content matures and authority builds.",
  },
  {
    question: "Do you guarantee #1 rankings?",
    answer:
      "No ethical agency can guarantee a specific #1 spot because Google's algorithm changes daily. We DO guarantee increases in organic traffic, keyword visibility, and lead quality based on proven methodologies.",
  },
  {
    question: "What makes 'Technical SEO' so important?",
    answer:
      "Think of Technical SEO as the foundation of a house. If your site is slow, has broken links, or can't be crawled by bots, even the best content won't rank. We fix the foundation first.",
  },
  {
    question: "Do I really need a blog?",
    answer:
      "Yes. Content is how you capture users at different stages of the buying journey. A blog allows you to target informational keywords, build authority, and earn backlinks naturally.",
  },
];

const tickerWords = ["Technical SEO", "Content Strategy", "Backlinks"];

export default function SeoOptimization() {
  // State for Local vs Global Switcher
  const [activeTab, setActiveTab] = useState("local");

  return (
    <div className="goods-page">
      <Navbar />

      {/* --- Hero --- */}
      <PageCover
        kicker="Search Engine Dominance"
        breadcrumb="Services / SEO"
        title={
          <>
            Rank <em>Higher</em> Sell More .
          </>
        }
        description="Being a best digital marketing company, , we create plans that show your brand right when shoppers are set to purchase - using smart timing instead of guesswork. Each move fits real behavior, so you connect at the perfect moment."
        clip={0} variant="strip"
        primary={{ label: "Get Free Audit", href: callLink }}
        feature={{
          title: "Trust the experts",
          subtitle: "Rank #1 Achieved",
          href: "#transparency",
          clip: 0,
          tag: "SEO",
        }}
      />

      {/* --- Dashboard snapshot (former hero visual) --- */}
      <section className="gp-section">
        <div className="gp-inner gp-split">
          <div className="goods-reveal">
            <div className="gp-eyebrow">
              <Asterisk /> SEO_DASHBOARD.EXE
            </div>
            <div className="seo-trust">
              <div className="seo-avatars">
                {[1, 2, 3].map((i) => (
                  <img
                    key={i}
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`}
                    alt="avatar"
                  />
                ))}
              </div>
              <span>Trust the experts</span>
            </div>
          </div>
          <div className="gp-card seo-dash goods-reveal">
            <div className="seo-bar-row">
              <div className="seo-bar-label">
                <span>Organic Traffic</span>
                <strong>+245%</strong>
              </div>
              <div className="seo-bar">
                <i style={{ width: "85%" }} />
              </div>
            </div>
            <div className="seo-bar-row">
              <div className="seo-bar-label">
                <span>Keyword Rankings</span>
                <strong>+120</strong>
              </div>
              <div className="seo-bar">
                <i style={{ width: "65%" }} />
              </div>
            </div>
            <div className="seo-badge">
              <CheckCircle2 size={14} />
              <span>Rank #1 Achieved</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- Ticker --- */}
      <div className="gp-marquee seo-ticker">
        <div className="gp-marquee-track">
          {[...Array(10)].map((_, i) =>
            tickerWords.map((w) => (
              <span key={`${i}-${w}`}>
                {w} <Asterisk size={18} />
              </span>
            )),
          )}
        </div>
      </div>

      {/* --- Real-Time Analytics Dashboard --- */}
      <section id="transparency" className="gp-section gp-white">
        <div className="gp-inner">
          <div className="gp-head-center goods-reveal">
            <div className="gp-eyebrow">
              <Asterisk /> Reporting
            </div>
            <h2 className="gp-h2">
              Total <em>Transparency.</em>
            </h2>
            <p className="gp-lead">
              No more guessing. We provide a real-time, custom dashboard so you
              can see exactly where every penny of your budget goes and the
              results it drives.
            </p>
          </div>

          <div className="seo-os goods-reveal">
            <div className="seo-os-side">
              <div className="seo-os-brand">
                <Activity size={18} /> Growthzee OS
              </div>
              {["Overview", "Rankings", "Backlinks", "Site Health", "Content"].map(
                (item, i) => (
                  <div key={i} className={i === 0 ? "active" : ""}>
                    {item}
                  </div>
                ),
              )}
            </div>

            <div className="seo-os-main">
              <div className="gp-card">
                <div className="gp-card-num">
                  <MousePointer2 size={18} />
                  <span>
                    +12% <ArrowUpRight size={12} />
                  </span>
                </div>
                <h4 className="seo-k">Organic Traffic</h4>
                <span className="seo-v">45,201</span>
              </div>
              <div className="gp-card">
                <div className="gp-card-num">
                  <Target size={18} />
                  <span>
                    +5 <ArrowUpRight size={12} />
                  </span>
                </div>
                <h4 className="seo-k">Keywords in Top 3</h4>
                <span className="seo-v">84</span>
              </div>
              <div className="gp-card">
                <div className="gp-card-num">
                  <Zap size={18} />
                  <span>98/100</span>
                </div>
                <h4 className="seo-k">Health Score</h4>
                <span className="seo-v">Excellent</span>
              </div>

              <div className="gp-card seo-chart-card">
                <div className="seo-chart-head">
                  <h4>Traffic Growth (6 Mo)</h4>
                  <span>
                    <i /> Organic
                  </span>
                </div>
                <div className="seo-chart">
                  {[30, 45, 40, 60, 75, 50, 80, 95, 85, 100].map((h, i) => (
                    <div key={i} style={{ height: `${h}%` }}>
                      <span>{h * 100}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="gp-card seo-donut-card">
                <div className="seo-donut">
                  <strong>72%</strong>
                  <span>Mobile</span>
                </div>
                <h4>Device Split</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Services Grid --- */}
      <section className="gp-section gp-dark">
        <div className="gp-inner">
          <div className="gp-head goods-reveal">
            <h2 className="gp-h2">
              THE <em>ALGORITHM</em> WHISPERERS.
            </h2>
            <p className="gp-lead">
              Search engines update 1000s of times a year. We keep your site
              future-proof with a holistic approach to optimization.
            </p>
          </div>
          <div className="gp-grid gp-grid-2">
            {seoServices.map((service, idx) => (
              <div
                key={idx}
                className="gp-card goods-reveal"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="gp-card-icon">{service.icon}</div>
                <h3 className="gp-h3">{service.title}</h3>
                <p className="gp-muted seo-desc">{service.desc}</p>
                <span className="product-tag">
                  Typical Result: {service.stat}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Local vs Global Switcher --- */}
      <section className="gp-section gp-gridbg">
        <div className="gp-inner">
          <div className="gp-head-center goods-reveal">
            <h2 className="gp-h2">
              Choose Your <em>Battlefield.</em>
            </h2>
            <p className="gp-lead">
              Different goals require different strategies. Which one fits you?
            </p>
            <div className="gp-tabs">
              <button
                onClick={() => setActiveTab("local")}
                className={activeTab === "local" ? "active" : ""}
              >
                Local SEO
              </button>
              <button
                onClick={() => setActiveTab("global")}
                className={activeTab === "global" ? "active" : ""}
              >
                Global SEO
              </button>
            </div>
          </div>

          <div className="gp-split seo-battle">
            <AnimatePresence mode="wait">
              {activeTab === "local" ? (
                <motion.div
                  key="local"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="gp-h3 seo-tab-title">
                    <span className="gp-card-icon">
                      <MapPin />
                    </span>
                    Dominate "Near Me" Searches
                  </h3>
                  <p className="gp-lead">
                    If your company relies on nearby clients, then getting seen
                    locally means picking a solid online strategy. Instead of
                    guessing what works, go for tactics that actually draw
                    attention right where it matters. We assist clinics, salons,
                    shops - also service pros - to show up first in local
                    searches, so you become the go-to pick nearby.
                  </p>
                  <ul className="gp-list">
                    <li>Google Map Pack Optimization</li>
                    <li>Google Business Profile Setup</li>
                    <li>Local Citation Building</li>
                    <li>Review & Reputation Management</li>
                  </ul>
                </motion.div>
              ) : (
                <motion.div
                  key="global"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="gp-h3 seo-tab-title">
                    <span className="gp-card-icon">
                      <Globe />
                    </span>
                    Scale Beyond Borders - Go Worldwide
                  </h3>
                  <p className="gp-lead">
                    Brands looking to grow overseas can count on us - our crew
                    creates plans so you show up worldwide. While we’re known
                    for top-tier digital marketing, what matters is results.
                    Instead of hype, we focus on real tools that boost
                    visibility across borders. Not just talk, but action that
                    gets noticed far beyond your home base. We tweak your site
                    so it pulls in visitors from different places while ranking
                    high on worldwide searches.
                  </p>
                  <ul className="gp-list">
                    <li>International Keyword Targeting</li>
                    <li>Multi-Region & Multilingual SEO</li>
                    <li>Technical SEO for Global Reach</li>
                    <li>Worldwide Competitor Analysis</li>
                    <li>High-Authority Global Backlinks</li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="seo-case-visual">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                alt=""
              />
              <div className="seo-case-caption">
                <span className="product-tag">
                  {activeTab === "local"
                    ? "CASE STUDY: DENTIST"
                    : "CASE STUDY: SAAS"}
                </span>
                <h3>
                  {activeTab === "local"
                    ? "+300% Calls in 90 Days"
                    : "10k to 100k Monthly Visitors"}
                </h3>
                <button>
                  Read Full Story <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Comparison: Us vs Them --- */}
      <section className="gp-section">
        <div className="gp-inner">
          <div className="gp-head-center goods-reveal">
            <h2 className="gp-h2">
              Why <span className="gp-tilt">Growthzee</span> Wins.
            </h2>
          </div>
          <div className="gp-grid gp-grid-2 seo-compare">
            <div className="gp-card goods-reveal seo-bad">
              <div className="seo-compare-head">
                <ShieldAlert />
                <h3>Cheap SEO Agencies</h3>
              </div>
              <ul>
                <li>
                  <X size={18} /> Spammy backlinks that get you penalized (PBNs).
                </li>
                <li>
                  <X size={18} /> Keyword stuffing that ruins user experience.
                </li>
                <li>
                  <X size={18} /> Vanity metrics (traffic) with zero conversions.
                </li>
                <li>
                  <X size={18} /> "Set it and forget it" monthly reports.
                </li>
              </ul>
            </div>
            <div
              className="gp-card gp-card-lime goods-reveal"
              style={{ transitionDelay: "80ms" }}
            >
              <span className="product-tag staff-tag seo-rec">Recommended</span>
              <div className="seo-compare-head">
                <Zap />
                <h3>Growthzee Approach</h3>
              </div>
              <ul className="gp-list">
                <li>Data-led content clusters that build topical authority.</li>
                <li>Technical audits ensuring 100/100 Core Web Vitals.</li>
                <li>Focus on "Money Keywords" that drive sales.</li>
                <li>Transparent, live ROI dashboards.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- Case Study / Success --- */}
      <section className="gp-section gp-dark">
        <div className="gp-inner gp-split">
          <div className="goods-reveal">
            <div className="gp-eyebrow">
              <Asterisk /> Case study
            </div>
            <h2 className="gp-h2">
              Real Results.
              <br />
              <em>No Fluff.</em>
            </h2>
            <p className="gp-lead">
              See how we helped <strong>TechFlow.io</strong> scale from
              invisible to industry leader in just 8 months.
            </p>
            <div className="gp-stats seo-stats">
              <div className="gp-stat">
                <strong>450%</strong>
                <span>Organic Traffic</span>
              </div>
              <div className="gp-stat">
                <strong>$2.1M</strong>
                <span>Revenue Generated</span>
              </div>
            </div>
            <blockquote className="seo-quote">
              "Growthzee didn't just get us traffic. They got us customers.
              Their technical expertise is unmatched in the industry."
              <cite>— Alex Chen, CEO of TechFlow</cite>
            </blockquote>
          </div>

          <div className="gp-card goods-reveal">
            <div className="seo-chart-head">
              <h4>Organic Visibility</h4>
              <span className="seo-legend">
                <span>Before</span>
                <span className="seo-after">After Growthzee</span>
              </span>
            </div>
            <div className="seo-graph">
              <svg viewBox="0 0 100 50" preserveAspectRatio="none">
                <path
                  d="M0 45 Q 20 44, 40 40 T 100 5"
                  fill="none"
                  stroke="var(--goods-lime)"
                  strokeWidth="2"
                />
                <path
                  d="M0 45 Q 20 44, 40 40 T 100 5 V 50 H 0 Z"
                  fill="url(#seo-gradient)"
                  opacity="0.25"
                />
                <defs>
                  <linearGradient id="seo-gradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--goods-lime)" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              </svg>
              <i className="seo-dot seo-dot-before" />
              <i className="seo-dot seo-dot-after" />
              <span className="seo-annot">We started here</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- Ranking Roadmap --- */}
      <section className="gp-section gp-gridbg">
        <div className="gp-inner">
          <div className="gp-head goods-reveal">
            <h2 className="gp-h2">
              The Ranking <em>Roadmap.</em>
            </h2>
            <p className="gp-lead">
              No magic wands. Just a proven, repeatable engineering process.
            </p>
          </div>
          <div className="gp-grid gp-grid-4">
            {rankingProcess.map((step, i) => (
              <div
                key={i}
                className="gp-card goods-reveal"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="gp-card-num">
                  <span>[{step.step}]</span>
                </div>
                <div className="seo-step-media">
                  <ReferenceMedia index={[0, 1, 4, 5][i]} alt="" />
                </div>
                <h3 className="gp-h3">{step.title}</h3>
                <p className="gp-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FAQ Section --- */}
      <section className="gp-section">
        <div className="gp-inner seo-faq">
          <div className="gp-head goods-reveal">
            <h2 className="gp-h2">
              SEO Frequently Asked <em>Questions</em>
            </h2>
          </div>
          <div className="goods-reveal">
            {faqs.map((f) => (
              <FAQItem key={f.question} question={f.question} answer={f.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="access-section">
        <span>Free 15-point audit</span>
        <h2>
          READY TO
          <br />
          <em>DOMINATE?</em>
        </h2>
        <p>
          Your competitors are optimizing right now. Don't let them take your
          customers. Get a free 15-point video audit of your site today.
        </p>
        <div className="seo-cta-actions">
          <a
            href={callLink}
            target="_blank"
            rel="noopener noreferrer"
            className="gz-b gz-b-default"
          >
            Get My Audit <ArrowUpRight />
          </a>
          <button className="gz-b gz-b-outline">View Pricing</button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// --- Helper Component for FAQ ---
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`gp-acc-item ${isOpen ? "open" : ""}`}>
      <button className="gp-acc-q" onClick={() => setIsOpen(!isOpen)}>
        <span>{question}</span>
        <span className="gp-acc-icon">
          <Plus size={16} />
        </span>
      </button>
      {isOpen && <div className="gp-acc-a">{answer}</div>}
    </div>
  );
}
