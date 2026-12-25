"use client";

import {
  ArrowUpRight,
  Asterisk,
  Clapperboard,
  Crown,
  GalleryHorizontalEnd,
  ImageIcon,
} from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { ReferenceMedia } from "@/components/goods";

type Plan = {
  id: string;
  name: string;
  price: string;
  recommended?: boolean;
  reels: number;
  posts: number;
  carousels: number;
  groups: { title: string; items: string[] }[];
};

const plans: Plan[] = [
  {
    id: "Plan A",
    name: "Growth & Consistency Plan",
    price: "14,999",
    recommended: true,
    reels: 6,
    posts: 6,
    carousels: 2,
    groups: [
      {
        title: "Content Creation",
        items: [
          "6 Reels (Trend-aligned, creative & brand-focused with script planning)",
          "6 Creative Posts (Professionally designed static creatives)",
          "2 Carousel Posts (Value-driven or educational content)",
        ],
      },
      {
        title: "Content Strategy & Planning",
        items: [
          "Monthly content planning aligned with business objectives",
          "Creative concept & reel script planning",
          "Visual grid design management for a premium profile appearance",
          "Industry-specific trend research",
          "Strategic hashtag research for organic reach",
        ],
      },
      {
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
        title: "Key Focus Areas",
        items: [
          "High-quality creative content",
          "Consistent posting & brand recall",
          "Professional feed & grid alignment",
          "Improved organic visibility & engagement",
        ],
      },
    ],
  },
  {
    id: "Plan B",
    name: "Brand Authority & Visibility Plan",
    price: "19,999",
    reels: 8,
    posts: 8,
    carousels: 3,
    groups: [
      {
        title: "Content Creation",
        items: [
          "8 Reels (Creative, trend-aligned & brand-focused with script planning)",
          "8 Creative Posts (Professionally designed static creatives)",
          "3 Carousel Posts (Educational, storytelling or value-driven content)",
        ],
      },
      {
        title: "Content Strategy & Planning",
        items: [
          "Advanced monthly content planning aligned with business goals",
          "Creative ideation & reel script planning",
          "Visual grid design management for a premium brand look",
          "In-depth trend research based on industry & audience behavior",
          "Strategic hashtag research for organic discoverability",
        ],
      },
      {
        title: "Social Media Account Handling",
        items: [
          "Complete Instagram & Facebook account management",
          "Profile & bio optimization (branding & CTA focused)",
          "Scheduled posting with consistency",
          "View tracking & basic engagement management",
          "Regular account health monitoring",
        ],
      },
      {
        title: "Key Focus Areas",
        items: [
          "Strong brand authority",
          "Consistent & high-quality content",
          "Improved organic reach & engagement",
          "Professional brand positioning",
        ],
      },
    ],
  },
];

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const deliverables = [
    { Icon: Clapperboard, count: plan.reels, label: "Reels" },
    { Icon: ImageIcon, count: plan.posts, label: "Posts" },
    { Icon: GalleryHorizontalEnd, count: plan.carousels, label: "Carousels" },
  ];

  return (
    <div
      className={`gp-card packages-plan goods-reveal ${plan.recommended ? "gp-card-dark" : ""}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {plan.recommended && (
        <div className="packages-plan-badge">
          <Crown size={12} />
          Recommended
        </div>
      )}

      <div className="gp-card-num">
        <span>{plan.id}</span>
        <span className="packages-chip">Instagram / Facebook</span>
      </div>

      <h3 style={{ marginBottom: 20 }}>{plan.name}</h3>

      <div className="packages-price">
        <small>₹</small>
        {plan.price}
      </div>
      <div className="packages-price-note">per month + 18% GST · 100% payment upfront</div>

      <div className="packages-deliv">
        {deliverables.map(({ Icon, count, label }) => (
          <div key={label}>
            <Icon />
            <strong>{count}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      {plan.groups.map((group) => (
        <div key={group.title} className="packages-group">
          <h4>{group.title}</h4>
          <ul className="gp-list">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}

      <p className="packages-plan-foot">
        Organic social media management. Paid ads are not included.
      </p>

      <a
        href={whatsappLink(
          `Hi GrowthZee! I'm interested in ${plan.id} - ${plan.name} for Social Media Management (₹${plan.price}/month + 18% GST) - ${plan.reels} Reels, ${plan.posts} Creative Posts, ${plan.carousels} Carousel Posts. Please share the next steps.`,
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="gz-b gz-b-default packages-choose"
      >
        Choose Plan
        <ArrowUpRight size={14} />
      </a>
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
            planning, scroll-stopping creatives and complete account handling,
            so your profile looks premium every single day.
          </p>
          <div className="gp-stats">
            {[
              { k: String(plans.length), v: "Focused plans" },
              { k: String(Math.max(...plans.map((p) => p.reels))), v: "Reels / month max" },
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

      <div className="gp-grid gp-grid-2" style={{ gap: 20, marginBottom: 20 }}>
        {plans.map((plan, i) => (
          <PlanCard key={plan.id} plan={plan} index={i} />
        ))}
      </div>

      <div className="gp-card gp-card-lime packages-custom goods-reveal">
        <div>
          <h3>Need something bigger?</h3>
          <p>
            Get a custom social media plan built around your brand, content
            volume and growth goals.
          </p>
        </div>
        <a
          href={whatsappLink(
            "Hi GrowthZee! I'm looking for a custom Social Media Management plan for my brand. Please get in touch.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="gz-b packages-custom-btn"
        >
          Talk to an expert <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  );
}
