"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clapperboard,
  ImageIcon,
  GalleryHorizontalEnd,
  Sparkles,
  ChevronDown,
  Crown,
  Flame,
  ArrowUpRight,
  Brain,
  Settings2,
  Target,
  Asterisk,
} from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { ReferenceMedia } from "@/components/goods";

type Plan = {
  price: string;
  tier: string;
  reels: number;
  posts: number;
  carousels: number;
  advanced: boolean;
  tag?: "popular" | "value";
  hidden?: boolean;
};

const plans: Plan[] = [
  { price: "4,999", tier: "Starter", reels: 2, posts: 4, carousels: 0, advanced: false, hidden: true },
  { price: "6,999", tier: "Starter Plus", reels: 3, posts: 6, carousels: 1, advanced: false, hidden: true },
  { price: "9,999", tier: "Growth", reels: 4, posts: 6, carousels: 2, advanced: false, tag: "popular" },
  { price: "12,999", tier: "Growth Plus", reels: 6, posts: 6, carousels: 2, advanced: false },
  { price: "14,999", tier: "Pro", reels: 6, posts: 8, carousels: 3, advanced: true },
  { price: "17,999", tier: "Pro Plus", reels: 8, posts: 8, carousels: 3, advanced: true },
  { price: "19,999", tier: "Authority", reels: 10, posts: 5, carousels: 6, advanced: true, tag: "value" },
  { price: "22,999", tier: "Authority Plus", reels: 12, posts: 5, carousels: 6, advanced: true },
  { price: "24,999", tier: "Elite", reels: 15, posts: 8, carousels: 6, advanced: true },
  { price: "27,999", tier: "Elite Plus", reels: 17, posts: 8, carousels: 7, advanced: true },
];

const visiblePlans = plans.filter((plan) => !plan.hidden);

const strategyItems = [
  "Monthly content planning aligned with business objectives",
  "Creative concept & reel script planning",
  "Visual grid design management for a premium profile appearance",
  "Industry-specific trend research",
  "Strategic hashtag research for organic reach",
];

const handlingItems = [
  "Complete Instagram & Facebook management",
  "Profile & bio optimization",
  "Post scheduling & publishing",
  "Sharing Social Media Manager",
];

const everyPlanIncludes = [
  {
    icon: Brain,
    title: "Content Strategy & Planning",
    items: strategyItems,
  },
  {
    icon: Settings2,
    title: "Social Media Account Handling",
    items: [
      "Complete Instagram & Facebook management",
      "Profile & bio optimization",
      "Post scheduling & publishing",
      "View tracking & basic account engagement",
      "Page monitoring & consistency management",
    ],
  },
  {
    icon: Target,
    title: "Key Focus Areas",
    items: [
      "High-quality creative content",
      "Consistent posting & brand recall",
      "Professional feed & grid alignment",
      "Improved organic visibility & engagement",
    ],
  },
];

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const [open, setOpen] = useState(false);
  const tone = plan.tag === "popular" ? "gp-card-lime" : plan.tag === "value" ? "gp-card-dark" : "";

  const deliverables = [
    { Icon: Clapperboard, count: plan.reels, label: "Reels" },
    { Icon: ImageIcon, count: plan.posts, label: "Posts" },
    { Icon: GalleryHorizontalEnd, count: plan.carousels, label: "Carousels" },
  ];

  const focusItems = [
    "High-quality creative content",
    "Consistent posting & brand recall",
    ...(plan.advanced ? ["Improved organic visibility & engagement"] : []),
  ];

  return (
    <div
      className={`gp-card packages-plan goods-reveal ${tone}`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      {plan.tag && (
        <div className="packages-plan-badge">
          {plan.tag === "popular" ? <Flame size={12} /> : <Crown size={12} />}
          {plan.tag === "popular" ? "Most Popular" : "Best Value"}
        </div>
      )}

      <div className="gp-card-num">
        <span>{plan.tier}</span>
        <span className="packages-chip">
          {plan.advanced ? "Advance Strategy" : "Basic Strategy"}
        </span>
      </div>

      <div className="packages-price">
        <small>₹</small>
        {plan.price}
      </div>
      <div className="packages-price-note">per month · + 18% GST</div>

      <div className="packages-deliv">
        {deliverables.map(({ Icon, count, label }) => (
          <div key={label} className={count ? "" : "empty"}>
            <Icon />
            <strong>{count}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="packages-note">
        <Sparkles size={14} />
        Festival Story included
      </div>

      <FeatureGroup
        title={`${plan.advanced ? "Advance" : "Basic"} Content Strategy & Planning`}
        items={strategyItems.slice(0, 2)}
      />

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{ overflow: "hidden" }}
          >
            <ul className="gp-list packages-group">
              {strategyItems.slice(2).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <FeatureGroup title="Account Handling" items={handlingItems} />
            <FeatureGroup title="Key Focus" items={focusItems} />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        className={`packages-toggle ${open ? "open" : ""}`}
      >
        {open ? "Show less" : "View all features"}
        <ChevronDown />
      </button>

      <a
        href={whatsappLink(
          `Hi GrowthZee! I'm interested in the ${plan.tier} Social Media plan (₹${plan.price}/month) - ${plan.reels} Reels, ${plan.posts} Creative Posts, ${plan.carousels} Carousels. Please share the next steps.`,
        )}
        target="_blank"
        rel="noopener noreferrer"
        className={`gz-b packages-choose ${plan.tag === "value" ? "gz-b-default" : plan.tag === "popular" ? "gz-b-outline" : "gz-b-default"}`}
        style={plan.tag === "popular" ? { background: "var(--goods-ink)", color: "var(--goods-paper)", borderColor: "var(--goods-ink)" } : undefined}
      >
        Choose Plan
        <ArrowUpRight size={14} />
      </a>
    </div>
  );
}

function FeatureGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="packages-group">
      <h4>{title}</h4>
      <ul className="gp-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function SocialMediaPlans() {
  return (
    <div className="w-full">
      <div className="packages-intro">
        <div className="goods-reveal">
          <div className="gp-eyebrow">
            <Asterisk />
            Instagram & Facebook
          </div>
          <h3 className="gp-h2">
            Social Media Management <em>& Creative Design</em>
          </h3>
          <p className="gp-lead">
            Build a brand. Build trust. Build consistency. Strategic content
            planning, scroll-stopping creatives and a dedicated social media
            manager, so your profile looks premium every single day.
          </p>
          <div className="gp-stats">
            {[
              { k: String(visiblePlans.length), v: "Flexible plans" },
              { k: "17", v: "Reels / month max" },
              { k: "100%", v: "Organic growth" },
            ].map((s) => (
              <div key={s.v} className="gp-stat">
                <strong>{s.k}</strong>
                <span>{s.v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="packages-intro-media goods-reveal">
          <ReferenceMedia index={5} alt="Social media content" />
        </div>
      </div>

      <div className="gp-grid gp-grid-3" style={{ rowGap: 40, marginBottom: 48 }}>
        {visiblePlans.map((plan, i) => (
          <PlanCard key={plan.price} plan={plan} index={i} />
        ))}

        <div className="gp-card gp-card-dark packages-custom goods-reveal">
          <div className="gp-card-icon">
            <Crown />
          </div>
          <h3>Need something bigger?</h3>
          <p style={{ maxWidth: 440, marginBottom: 24 }}>
            Get a custom social media plan built around your brand, content
            volume and growth goals.
          </p>
          <a
            href={whatsappLink(
              "Hi GrowthZee! I'm looking for a custom Social Media Management plan for my brand. Please get in touch.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="gz-b gz-b-default"
            style={{ width: "fit-content" }}
          >
            Talk to an expert <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div style={{ marginBottom: 48 }}>
        <h4 className="gp-h3 goods-reveal" style={{ textAlign: "center", marginBottom: 32 }}>
          Included in <em>every</em> plan
        </h4>
        <div className="gp-grid gp-grid-3">
          {everyPlanIncludes.map(({ icon: Icon, title, items }, i) => (
            <div
              key={title}
              className="gp-card goods-reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="gp-card-icon">
                <Icon />
              </div>
              <h3 style={{ marginBottom: 18 }}>{title}</h3>
              <ul className="gp-list">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
