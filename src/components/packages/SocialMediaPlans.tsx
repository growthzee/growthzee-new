"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clapperboard,
  ImageIcon,
  GalleryHorizontalEnd,
  Sparkles,
  Check,
  ChevronDown,
  Crown,
  Flame,
  Heart,
  MessageCircle,
  Send,
  TrendingUp,
  ArrowRight,
  Brain,
  Settings2,
  Target,
} from "lucide-react";

type Plan = {
  price: string;
  tier: string;
  reels: number;
  posts: number;
  carousels: number;
  advanced: boolean;
  tag?: "popular" | "value";
};

const plans: Plan[] = [
  { price: "4,999", tier: "Starter", reels: 2, posts: 4, carousels: 0, advanced: false },
  { price: "6,999", tier: "Starter Plus", reels: 3, posts: 6, carousels: 1, advanced: false },
  { price: "9,999", tier: "Growth", reels: 4, posts: 6, carousels: 2, advanced: false, tag: "popular" },
  { price: "12,999", tier: "Growth Plus", reels: 6, posts: 6, carousels: 2, advanced: false },
  { price: "14,999", tier: "Pro", reels: 6, posts: 8, carousels: 3, advanced: true },
  { price: "17,999", tier: "Pro Plus", reels: 8, posts: 8, carousels: 3, advanced: true },
  { price: "19,999", tier: "Authority", reels: 10, posts: 5, carousels: 6, advanced: true, tag: "value" },
  { price: "22,999", tier: "Authority Plus", reels: 12, posts: 5, carousels: 6, advanced: true },
  { price: "24,999", tier: "Elite", reels: 15, posts: 8, carousels: 6, advanced: true },
  { price: "27,999", tier: "Elite Plus", reels: 17, posts: 8, carousels: 7, advanced: true },
];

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

export const WHATSAPP_NUMBER = "919963832825";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

function PhoneIllustration() {
  const floaters = [
    { Icon: Heart, className: "top-6 -left-4 bg-pink-500/20 text-pink-400", delay: 0 },
    { Icon: MessageCircle, className: "top-1/3 -right-6 bg-[#00F0FF]/20 text-[#00F0FF]", delay: 0.6 },
    { Icon: Send, className: "bottom-16 -left-8 bg-[#9bfe3d]/20 text-[#9bfe3d]", delay: 1.2 },
    { Icon: TrendingUp, className: "-bottom-2 right-0 bg-amber-400/20 text-amber-300", delay: 1.8 },
  ];

  return (
    <div className="relative mx-auto w-[200px] h-[340px] md:w-[230px] md:h-[390px]">
      <div className="absolute inset-0 -m-10 rounded-full bg-gradient-to-tr from-[#9bfe3d]/25 via-transparent to-[#00F0FF]/25 blur-3xl" />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-full w-full rounded-[2.2rem] border border-white/15 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
      >
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/10" />
        <div className="mb-3 flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#9bfe3d] to-[#00F0FF] p-[2px]">
            <div className="h-full w-full rounded-full bg-black" />
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-16 rounded bg-white/30" />
            <div className="h-1.5 w-10 rounded bg-white/10" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.07 }}
              className={`aspect-square rounded-md ${
                i % 4 === 0
                  ? "bg-gradient-to-br from-[#9bfe3d]/70 to-[#1a3700]"
                  : i % 4 === 1
                    ? "bg-gradient-to-br from-[#00F0FF]/60 to-[#002022]"
                    : i % 4 === 2
                      ? "bg-gradient-to-br from-pink-500/50 to-purple-900/60"
                      : "bg-gradient-to-br from-amber-300/50 to-orange-900/60"
              }`}
            />
          ))}
        </div>
        <div className="mt-3 flex items-end gap-1 h-12 md:h-16">
          {[40, 65, 50, 80, 70, 95].map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-[#9bfe3d]/30 to-[#9bfe3d]"
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 1 + i * 0.1, duration: 0.6 }}
            />
          ))}
        </div>
      </motion.div>
      {floaters.map(({ Icon, className, delay }, i) => (
        <motion.div
          key={i}
          className={`absolute flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 backdrop-blur-md ${className}`}
          animate={{ y: [0, -12, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, delay, ease: "easeInOut" }}
        >
          <Icon className="h-5 w-5" />
        </motion.div>
      ))}
    </div>
  );
}

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const [open, setOpen] = useState(false);
  const featured = !!plan.tag;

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
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -8 }}
      className={`group relative rounded-3xl p-[1px] ${
        featured
          ? "bg-gradient-to-b from-[#9bfe3d] via-[#9bfe3d]/30 to-[#00F0FF]/40 shadow-[0_0_60px_rgba(155,254,61,0.15)]"
          : "bg-gradient-to-b from-white/15 to-white/[0.03] hover:from-[#9bfe3d]/50"
      }`}
    >
      {plan.tag && (
        <div className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-[#9bfe3d] px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-[#1a3700] shadow-lg">
          {plan.tag === "popular" ? <Flame className="h-3 w-3" /> : <Crown className="h-3 w-3" />}
          {plan.tag === "popular" ? "Most Popular" : "Best Value"}
        </div>
      )}

      <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-[#0b0b0b]/95 p-6 md:p-7 backdrop-blur-xl">
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#9bfe3d]/10 blur-3xl transition-opacity duration-500 opacity-40 group-hover:opacity-100" />

        <div className="mb-5 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9bfe3d]">
            {plan.tier}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
              plan.advanced
                ? "bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20"
                : "bg-white/5 text-[#bfcab0] border border-white/10"
            }`}
          >
            {plan.advanced ? "Advance Strategy" : "Basic Strategy"}
          </span>
        </div>

        <div className="mb-6">
          <div className="flex items-start gap-1">
            <span className="mt-2 text-xl font-semibold text-[#bfcab0]">₹</span>
            <span className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
              {plan.price}
            </span>
          </div>
          <div className="mt-1 font-mono text-[11px] text-[#bfcab0]">
            per month · + 18% GST
          </div>
        </div>

        <div className="mb-6 grid grid-cols-3 gap-2">
          {deliverables.map(({ Icon, count, label }) => (
            <div
              key={label}
              className={`rounded-2xl border p-3 text-center transition-colors ${
                count
                  ? "border-white/10 bg-white/[0.03] group-hover:border-[#9bfe3d]/30"
                  : "border-white/5 opacity-40"
              }`}
            >
              <Icon className="mx-auto mb-1.5 h-4 w-4 text-[#9bfe3d]" />
              <div className="text-xl font-bold text-white">{count}</div>
              <div className="text-[10px] uppercase tracking-wider text-[#bfcab0]">
                {label}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-5 flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400/10 to-transparent px-3 py-2 text-xs text-amber-200">
          <Sparkles className="h-3.5 w-3.5" />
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
              className="overflow-hidden"
            >
              <ul className="mb-4 space-y-2">
                {strategyItems.slice(2).map((item) => (
                  <FeatureItem key={item} text={item} />
                ))}
              </ul>
              <FeatureGroup title="Account Handling" items={handlingItems} />
              <FeatureGroup title="Key Focus" items={focusItems} />
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setOpen((o) => !o)}
          className="mb-6 inline-flex items-center gap-1 self-start text-[11px] font-mono text-[#9bfe3d] hover:text-white transition-colors cursor-pointer"
        >
          {open ? "Show less" : "View all features"}
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>

        <a
          href={whatsappLink(
            `Hi GrowthZee! I'm interested in the ${plan.tier} Social Media plan (₹${plan.price}/month) - ${plan.reels} Reels, ${plan.posts} Creative Posts, ${plan.carousels} Carousels. Please share the next steps.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-auto flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
            featured
              ? "bg-[#9bfe3d] text-[#1a3700] hover:shadow-[0_0_30px_rgba(155,254,61,0.45)]"
              : "border border-white/10 bg-white/[0.03] text-white hover:bg-[#9bfe3d] hover:text-[#1a3700]"
          }`}
        >
          Choose Plan
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </motion.div>
  );
}

function FeatureGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mb-4">
      <h4 className="mb-2.5 text-[11px] font-mono font-bold uppercase tracking-wider text-white/80">
        {title}
      </h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <FeatureItem key={item} text={item} />
        ))}
      </ul>
    </div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2.5 text-[13px] leading-snug text-[#d4d2d1]">
      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#9bfe3d]/15">
        <Check className="h-2.5 w-2.5 text-[#9bfe3d]" strokeWidth={3} />
      </span>
      {text}
    </li>
  );
}

export default function SocialMediaPlans() {
  return (
    <div className="w-full">
      <div className="relative mb-16 grid grid-cols-1 items-center gap-12 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0f1a05] via-[#0a0a0a] to-[#001a1c] p-8 md:grid-cols-[1.3fr_1fr] md:p-14">
        <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px]" />
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#9bfe3d]/30 bg-[#9bfe3d]/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#9bfe3d]">
            <Sparkles className="h-3.5 w-3.5" />
            Instagram & Facebook
          </div>
          <h3 className="mb-4 text-3xl font-extrabold leading-tight text-white md:text-5xl">
            Social Media Management{" "}
            <span className="bg-gradient-to-r from-[#9bfe3d] to-[#00F0FF] bg-clip-text text-transparent">
              & Creative Design
            </span>
          </h3>
          <p className="mb-8 max-w-xl text-sm leading-relaxed text-[#bfcab0] md:text-base">
            Build a brand. Build trust. Build consistency. Strategic content
            planning, scroll-stopping creatives and a dedicated social media
            manager, so your profile looks premium every single day.
          </p>
          <div className="flex flex-wrap gap-6">
            {[
              { k: "10", v: "Flexible plans" },
              { k: "17", v: "Reels / month max" },
              { k: "100%", v: "Organic growth" },
            ].map((s) => (
              <div key={s.v}>
                <div className="text-2xl font-bold text-white md:text-3xl">{s.k}</div>
                <div className="text-[11px] uppercase tracking-wider text-[#bfcab0]">{s.v}</div>
              </div>
            ))}
          </div>
        </motion.div>
        <div className="relative py-6">
          <PhoneIllustration />
        </div>
      </div>

      <div className="mb-12 grid grid-cols-1 gap-x-6 gap-y-10 pt-4 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <PlanCard key={plan.price} plan={plan} index={i} />
        ))}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative flex flex-col justify-center overflow-hidden rounded-3xl border border-dashed border-[#9bfe3d]/30 bg-gradient-to-br from-[#9bfe3d]/10 via-transparent to-[#00F0FF]/10 p-8 sm:col-span-2 lg:col-span-2"
        >
          <motion.div
            className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 rounded-full border border-[#9bfe3d]/20"
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.2, 0.6] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <Crown className="mb-4 h-8 w-8 text-[#9bfe3d]" />
          <h4 className="mb-2 text-2xl font-bold text-white md:text-3xl">
            Need something bigger?
          </h4>
          <p className="mb-6 max-w-md text-sm text-[#bfcab0]">
            Get a custom social media plan built around your brand, content
            volume and growth goals.
          </p>
          <a
            href={whatsappLink(
              "Hi GrowthZee! I'm looking for a custom Social Media Management plan for my brand. Please get in touch.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-black transition-all hover:gap-4 hover:bg-[#9bfe3d] cursor-pointer"
          >
            Talk to an expert <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>

      <div className="mb-12 rounded-[2rem] border border-white/10 bg-white/[0.02] p-6 md:p-10">
        <h4 className="mb-8 text-center text-xl font-bold text-white md:text-3xl">
          Included in <span className="text-[#9bfe3d]">every</span> plan
        </h4>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {everyPlanIncludes.map(({ icon: Icon, title, items }, i) => (
            <motion.div
              key={title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-white/5 bg-black/40 p-6"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#9bfe3d]/20 to-[#00F0FF]/20">
                <Icon className="h-5 w-5 text-[#9bfe3d]" />
              </div>
              <h5 className="mb-4 font-bold text-white">{title}</h5>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <FeatureItem key={item} text={item} />
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
