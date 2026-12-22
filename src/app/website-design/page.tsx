"use client";

import Navbar from "@/common/Navbar";
import Footer from "@/components/Footer";
import { PageCover, ReferenceMedia, callLink } from "@/components/goods";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Asterisk,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Globe,
  Layout,
  PenTool,
  Plus,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  XCircle,
  Zap,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import "./website-design.css";

// --- Data ---
const techStack = [
  "React",
  "Next.js",
  "Node.js",
  "Shopify",
  "WordPress",
  "MongoDB",
  "AWS",
  "Tailwind",
  "Framer Motion",
  "Vercel",
];

const devServices = [
  {
    id: "shopify",
    title: "Shopify Storefronts",
    subtitle: "Conversion-Focused Ecommerce",
    desc: "We create quick-loading Shopify sites that convert well - using tailored designs, seamless connections, while focusing on mobile speed.",
    features: [
      "Custom Theme Development",
      "App Integration",
      "CRO Optimization",
    ],
    icon: <ShoppingBag size={20} />,
    variant: "gp-card-lime",
  },
  {
    id: "nextjs",
    title: "Next.js Development",
    subtitle: "Blazing-Fast SEO Engines",
    desc: "Fast websites today use server-side tricks so they show up fast in search results while loading right away. They run quick thanks to smart tech behind the scenes that helps them pop open instantly.",
    features: ["Server-Side Rendering", "Top-tier SEO", "Vercel Deployment"],
    icon: <Zap size={20} />,
    variant: "gp-card-dark",
  },
  {
    id: "mern",
    title: "MERN Stack Apps",
    subtitle: "Custom Web Applications",
    desc: "We create strong, growing apps - like SaaS tools, dashboards, or online hubs - with MongoDB, Express, React, but also Node.",
    features: ["Full-Stack Logic", "Real-time Data", "API Development"],
    icon: <Database size={20} />,
    variant: "",
  },
  {
    id: "web-app",
    title: "Web App Development",
    subtitle: "Modern Web Systems",
    desc: "We build quick, safe, web tools that fit your company - simple to run, smooth-working, yet ready to expand over time.",
    features: ["Custom Features", "Security Hardening", "Speed Optimization"],
    icon: <Layout size={20} />,
    variant: "",
  },
];

const hostingFeatures = [
  {
    icon: <Rocket size={20} />,
    title: "Turbo Speed",
    desc: "NVMe SSDs work with LiteSpeed machines - loads super quick.",
  },
  {
    icon: <ShieldCheck size={20} />,
    title: "Ironclad Security",
    desc: "Get free SSL plus regular malware checks along with automatic DDoS defense.",
  },
  {
    icon: <Globe size={20} />,
    title: "99.9% Uptime",
    desc: "Fault-tolerant web hubs keep your page running nonstop.",
  },
];

const processSteps = [
  {
    id: "01",
    title: "Discovery",
    desc: "We get what you do, your targets - also who uses it - before we begin anything.",
    icon: <Search size={20} />,
  },
  {
    id: "02",
    title: "Architect",
    desc: "We're setting up the database, picking a solid tech combo, while sketching out smooth interface designs.",
    icon: <PenTool size={20} />,
  },
  {
    id: "03",
    title: "Construct",
    desc: "We craft solid code, while putting together the front end along with the back end - making sure everything’s tested well.",
    icon: <Code2 size={20} />,
  },
  {
    id: "04",
    title: "Deploy",
    desc: "We got the server ready, then hooked up the domain - after that, we did SEO and quality tests before going live.",
    icon: <Rocket size={20} />,
  },
];

export default function WebsiteDesign() {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <div className="goods-page">
      <Navbar />

      <PageCover
        kicker="Digital Engineering"
        title={
          <>
            We build <br />
            <em>digital empires.</em>
          </>
        }
        description="From high-conversion Shopify stores to complex custom Web Applications. We code the infrastructure that powers your business growth."
        clip={7} variant="browser"
        primary={{ label: "Start Project", href: callLink }}
        secondary={{ label: "View Portfolio", href: "/portfolio" }}
        breadcrumb="Services / Website Design"
      />

      {/* --- Tech Stack Marquee --- */}
      <section className="family-section">
        <div className="family-heading goods-reveal">
          <h2>
            The stack
            <br />
            we ship with<span>✳</span>
          </h2>
        </div>
        {[0, 1].map((row) => (
          <div className={`family-marquee family-row-${row}`} key={row}>
            <div className="family-track">
              {Array.from({ length: 2 }, (_, repeat) =>
                techStack.map((tech, i) => (
                  <span className="family-person" key={`${repeat}-${tech}`}>
                    <span className={`family-avatar avatar-${i % 4}`}>
                      {tech.slice(0, 2)}
                    </span>
                    {tech}
                  </span>
                )),
              )}
            </div>
          </div>
        ))}
      </section>

      {/* --- Development Services --- */}
      <section className="gp-section">
        <div className="gp-inner">
          <div className="gp-head goods-reveal">
            <div>
              <span className="gp-eyebrow">
                <Asterisk /> What we build
              </span>
              <h2 className="gp-h2">
                Our <em>Codebase.</em>
              </h2>
            </div>
            <p className="gp-lead">
              We don't use templates. We engineer solutions tailored to your
              specific business logic and scalability needs.
            </p>
          </div>

          <div className="gp-grid gp-grid-2">
            {devServices.map((service, i) => (
              <div
                key={service.id}
                className={`gp-card ${service.variant} goods-reveal`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="gp-card-num">
                  <span>[0{i + 1}]</span>
                  <span>{service.subtitle}</span>
                </div>
                <div className="gp-card-icon">{service.icon}</div>
                <h3 className="gp-h3">{service.title}</h3>
                <p>{service.desc}</p>
                <ul className="gp-list">
                  {service.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Comparison Section --- */}
      <section className="gp-section gp-dark">
        <div className="gp-inner gp-split">
          <div className="goods-reveal">
            <span className="gp-eyebrow">
              <Asterisk /> Custom vs. template
            </span>
            <h2 className="gp-h2">
              Stop Using <br />
              <span style={{ textDecoration: "line-through", textDecorationColor: "var(--goods-lime)", opacity: 0.6 }}>
                Templates.
              </span>
            </h2>
            <p className="gp-lead">
              Generic themes are bloated, insecure, and look like everyone else.
              Custom engineering is the only way to stand out and rank high.
            </p>

            <div style={{ display: "grid", gap: 16, marginTop: 32 }}>
              <div className="gp-card website-design-compare wd-muted">
                <XCircle style={{ color: "var(--goods-pink)", flexShrink: 0 }} />
                <div>
                  <h4>Template Site</h4>
                  <p className="gp-muted">
                    Slow load times due to unused code bloat. Security
                    vulnerabilities from excessive plugins.
                  </p>
                </div>
              </div>
              <div className="gp-card gp-card-lime website-design-compare">
                <CheckCircle2 style={{ flexShrink: 0 }} />
                <div>
                  <span className="website-design-badge">Our Standard</span>
                  <h4>Growthzee Architecture</h4>
                  <p>
                    Hand-coded for 100/100 Lighthouse scores. Hardened security
                    and infinite scalability.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="website-design-code goods-reveal">
            <div className="wd-dim">// Spaghetti Code (Them)</div>
            <div className="wd-bad">
              {`<div><div class="wrapper"><div class="inner-wrapper"><div class="plugin-container">...</div></div></div></div>`}
            </div>
            <div className="wd-name">// Clean Architecture (Us)</div>
            <div>
              <span className="wd-key">export default</span>{" "}
              <span className="wd-fn">function</span>{" "}
              <span className="wd-name">Hero</span>() {"{"} <br />
              &nbsp;&nbsp;<span className="wd-key">return</span> (
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&lt;
              <span className="wd-key">motion.div</span>{" "}
              <span className="wd-fn">initial</span>=
              <span>{`{{ opacity: 0 }}`}</span>&gt;
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;
              <span className="wd-key">h1</span>&gt;High
              Performance&lt;/<span className="wd-key">h1</span>&gt;
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&lt;/
              <span className="wd-key">motion.div</span>&gt;
              <br />
              &nbsp;&nbsp;);
              <br />
              {"}"}
            </div>
          </div>
        </div>
      </section>

      {/* --- Process Section --- */}
      <section className="gp-section gp-gridbg">
        <div className="gp-inner">
          <div className="gp-head gp-head-center goods-reveal">
            <span className="gp-eyebrow">
              <Asterisk /> How we work
            </span>
            <h2 className="gp-h2">
              The <span className="gp-tilt">Build Protocol.</span>
            </h2>
            <p className="gp-lead">How we go from concept to deployment.</p>
          </div>

          <div className="gp-grid gp-grid-4">
            {processSteps.map((step, i) => (
              <div
                key={step.id}
                className="gp-card goods-reveal"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="gp-card-num">
                  <span>[{step.id}]</span>
                </div>
                <div className="gp-card-icon">{step.icon}</div>
                <h3 className="gp-h3">{step.title}</h3>
                <p className="gp-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Hosting & Infrastructure --- */}
      <section className="gp-section gp-dark">
        <div className="gp-inner gp-split">
          <div className="goods-reveal">
            <span className="gp-eyebrow">
              <Server size={14} /> Managed Hosting
            </span>
            <h2 className="gp-h2">
              We don't just create it
              <br />
              instead <em>we keep it </em> running.
            </h2>
            <p className="gp-lead">
              Quit stressing over crashes, laggy pages, or messed-up servers.
              Your hosted site runs quick, stays safe, yet remains up all the
              time.
            </p>

            <div className="gp-grid gp-grid-3" style={{ marginTop: 32 }}>
              {hostingFeatures.map((feature, i) => (
                <div
                  key={feature.title}
                  className="gp-card goods-reveal"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="gp-card-icon">{feature.icon}</div>
                  <h4 className="gp-h3">{feature.title}</h4>
                  <p className="gp-muted">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="website-design-hosting-visual goods-reveal">
            <ReferenceMedia index={0} alt="Infrastructure dashboard" />
            <div className="wd-ring">
              <motion.div style={{ rotate }}>
                <Cpu size={64} />
              </motion.div>
            </div>
            <div className="website-design-status">
              <span className="wd-live">SYSTEM STATUS: OPERATIONAL</span>
              <span>LATENCY: 12ms</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- Mobile Optimization Section --- */}
      <section className="gp-section">
        <div className="gp-inner gp-split">
          <div className="goods-reveal">
            <span className="gp-eyebrow">
              <Asterisk /> Mobile first
            </span>
            <h2 className="gp-h2">
              Mobile First. <br />
              <em>Because 70% of traffic is small screen.</em>
            </h2>
            <p className="gp-lead">
              We design for the thumb, not just the mouse. Your website will
              look and function flawlessly on every device, ensuring you capture
              every mobile customer.
            </p>
            <div style={{ display: "grid", gap: 16, marginTop: 32 }}>
              <div className="gp-card website-design-compare">
                <div className="gp-card-icon"><Smartphone size={20} /></div>
                <div>
                  <h4>Responsive Touchpoints</h4>
                  <p className="gp-muted">Buttons sized for fingers, not cursors.</p>
                </div>
              </div>
              <div className="gp-card website-design-compare">
                <div className="gp-card-icon"><Zap size={20} /></div>
                <div>
                  <h4>Optimized Images</h4>
                  <p className="gp-muted">Next-gen formats for instant mobile loading.</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="website-design-phone"
          >
            <div className="wd-screen">
              <ReferenceMedia index={5} alt="Mobile preview" />
              <span>Growthzee</span>
            </div>
            <div className="wd-row">
              <div />
              <div />
            </div>
            <div className="wd-btn" />
          </motion.div>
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
            question="Who owns the code after the project is done?"
            answer="The code ownership goes to you. We, as a top digital marketing agency and best digital marketing company, do not keep any code ownership with us after the final payment; rather, we transfer 100% ownership to you."
          />
          <FAQItem
            question="Will my site be easy to edit?"
            answer="Certainly. We create user-friendly dashboards as a part of our best digital marketing services so that your team will be able to update content without any difficulty."
          />
          <FAQItem
            question="Do you provide maintenance?"
            answer="Yes, we are glad to. Our digital marketing agency has on offer monthly care plans that include updates, content changes, and 24/7 monitoring."
          />
          <FAQItem
            question="How long does a typical build take?"
            answer="Generally, corporate sites are done in 4–6 weeks. The timeline for advanced web apps or e-commerce projects is 8–12 weeks, depending on the features, and this is all backed up by our expert digital marketing ​‍​‌‍​‍‌services."
          />
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="access-section">
        <span>Now or never</span>
        <h2>
          Ready to
          <br />
          <em>Upgrade?</em>
        </h2>
        <p>
          Whether you need a simple WordPress blog or a complex MERN stack
          application, we have the code to make it happen.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 36 }}>
          <a href={callLink} target="_blank" rel="noopener noreferrer" className="gz-b gz-b-default">
            Get A Quote
            <ArrowUpRight />
          </a>
          <a href="/portfolio" className="gz-b gz-b-outline">
            See Case Studies
            <ArrowUpRight />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// --- Helper Component for FAQ ---
function FAQItem({ question, answer }: { question: string; answer: ReactNode }) {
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
