"use client";

import Navbar from "@/common/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Asterisk,
  BarChart3,
  Check,
  CheckCircle2,
  Heart,
  MessageCircle,
  Plus,
  Repeat,
  Users,
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  TrendingUp,
  Share2,
  ExternalLink,
  Eye,
  Instagram,
  Linkedin,
  Youtube,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useState, useRef, useEffect, type ReactNode } from "react";
import { PageCover, GoodsCta } from "@/components/goods";
import "./smm.css";

// --- Types & Data ---

const organicMetrics = [
  {
    title: "Follower Growth",
    value: "350",
    unit: "%",
    icon: <BarChart3 className="w-6 h-6" />,
    description: "Average growth across managed organic accounts.",
  },
  {
    title: "Engagement",
    value: "12",
    unit: "%",
    icon: <MessageCircle className="w-6 h-6" />,
    description: "Consistent engagement levels above industry standards.",
  },
  {
    title: "Profile Visits",
    value: "50",
    unit: "K+",
    icon: <Users className="w-6 h-6" />,
    description: "Monthly profile traffic driven by viral strategy.",
  },
];

const clientLogos = [
  { name: "Asian Bond", logo: "/asian bond logo 001.png", category: "B2B & Tech", description: "B2B Financial Scaling Solutions", growth: "+310% Reach", platforms: ["linkedin", "instagram"] },
  { name: "GrowthZee Partner", logo: "/fulllogo_transparent.png", category: "B2B & Tech", description: "Agency Growth Systems", growth: "+450% Engagement", platforms: ["instagram", "youtube", "linkedin"] },
  { name: "Rasoi King", logo: "/rasoi king new logo (1).png", category: "Lifestyle & FMCG", description: "D2C Spices & Gourmet Brand", growth: "+280% Sales", platforms: ["instagram", "facebook"] },
  { name: "Eco Lifestyle", logo: "/IMG_2413.png", category: "E-Commerce", description: "Sustainable Consumer Retail", growth: "+500% Views", platforms: ["instagram", "tiktok"] },
  { name: "Modish Wear", logo: "/Untitled-design-1 (4).png", category: "E-Commerce", description: "D2C Apparel & Modern Fashion", growth: "+380% Conversions", platforms: ["instagram", "tiktok", "facebook"] },
  { name: "Kbiyara", logo: "/kbiyara logo green.png", category: "E-Commerce", description: "Organic Ayurvedic Wellness Range", growth: "+420% Leads", platforms: ["instagram", "youtube"] },
  { name: "Jobzshala", logo: "/Jobzshala Logo-02.png", category: "Education & Services", description: "Global Career Platform & Portal", growth: "+620% Traffic", platforms: ["linkedin", "instagram", "youtube"] },
  { name: "Modern Living", logo: "/logo lockup green.png", category: "Lifestyle & FMCG", description: "Smart Home Living Systems", growth: "+210% Reach", platforms: ["instagram", "facebook"] },
  { name: "Auraways", logo: "/Auraways logo 1.png", category: "Education & Services", description: "Global Travel & Immigration Support", growth: "+340% Bookings", platforms: ["instagram", "youtube", "linkedin"] },
  { name: "Haripriye", logo: "/HARIPRIYE LOGO-01.png", category: "Lifestyle & FMCG", description: "Artisanal Traditional Confectionery", growth: "+290% Engagement", platforms: ["instagram", "facebook"] },
  { name: "Corporate Hub", logo: "/logo.png", category: "B2B & Tech", description: "Corporate Workplace Accelerator", growth: "+180% Leads", platforms: ["linkedin"] },
  { name: "Athleta Gear", logo: "/474802338_660290993335714_3333538994452480484_n.jpg", category: "E-Commerce", description: "Performance Wear & Fitness App", growth: "+530% Views", platforms: ["instagram", "tiktok"] },
  { name: "Cafe Delight", logo: "/514589699_18275147488279885_1787357067326707066_n.jpg", category: "Lifestyle & FMCG", description: "Aesthetic Specialty Coffee Chain", growth: "+260% Footfall", platforms: ["instagram", "facebook"] },
  { name: "Elite Decor", logo: "/533137437_17851901640527703_3307439172453013123_n.jpg", category: "E-Commerce", description: "Luxury Furnishings & Bespoke Home", growth: "+310% Sales", platforms: ["instagram", "pinterest"] },
  { name: "TechSprint", logo: "/612992896_17874398616472016_3111202136808826232_n.jpg", category: "B2B & Tech", description: "Next-gen SaaS Workflow Tools", growth: "+490% Installs", platforms: ["linkedin", "youtube"] },
  { name: "Glow & Co", logo: "/619934683_17849456628666008_8975028287258288799_n.jpg", category: "E-Commerce", description: "Organic Vegan Skincare Studio", growth: "+370% Subscriptions", platforms: ["instagram", "tiktok"] },
];

const ugcExamples = [
  {
    videoSource: "https://res.cloudinary.com/dkt9cyu1u/video/upload/v1767784156/Video-27_hukdvq.mp4",
    href: "https://www.instagram.com/reel/DNGQLxeIifp/?igsh=bmdqcGxwYnd5ODFn",
    creator: {
      name: "vorne_in",
      avatar: "https://res.cloudinary.com/dkt9cyu1u/image/upload/v1767786328/white_logo_vorne_430x_zp8gbg.webp?auto=format&fit=crop&w=100&q=80",
    },
    title: "Vorne Activewear Launch Promo",
    category: "Reels & Ads",
    stats: { likes: "241", views: "45.6k", shares: "128", comments: "18" },
    strategy: {
      hook: "Instant visual contrast: showcasing material flexibility within the first 1.5 seconds.",
      retention: "Fast-cut styling sync'd to upbeat lo-fi track keeps completion rate high.",
      cta: "Exclusive discount code overlay with direction to shop via bio.",
    }
  },
  {
    videoSource: "https://res.cloudinary.com/dkt9cyu1u/video/upload/v1767784101/Video-698_fcpoya.mp4",
    href: "https://www.instagram.com/reel/DM7YthgzQ1X/?igsh=c2d5eWc4cTR3bXlx",
    creator: {
      name: "growthzee",
      avatar: "https://res.cloudinary.com/dkt9cyu1u/image/upload/v1767785945/GrowthZee_Final_Logo_White-01_ftuoqk.png?auto=format&fit=crop&w=100&q=80",
    },
    title: "Organic Brand Strategy Roadmap",
    category: "Explainer Content",
    stats: { likes: "327", views: "171k", shares: "1.2k", comments: "89" },
    strategy: {
      hook: "Direct bold question: 'Why your social campaigns are burning cash without conversions?'",
      retention: "Step-by-step whiteboard animation & screen overlays mapping ad frameworks.",
      cta: "CTA to download full free audit templates directly from DM automation.",
    }
  },
  {
    videoSource: "https://res.cloudinary.com/dkt9cyu1u/video/upload/v1767785368/Video-774_ha7s0j.mp4",
    href: "https://www.instagram.com/reel/DNYJ1QKS9Xt/?igsh=bG53MjBkMjhuejVz",
    creator: {
      name: "kerala_secrets_",
      avatar: "https://res.cloudinary.com/dkt9cyu1u/image/upload/v1767785943/logo_kerala_vn2wgn.png?auto=format&fit=crop&w=100&q=80",
    },
    title: "Kerala Hidden Getaways Tour",
    category: "UGC Travel",
    stats: { likes: "182", views: "23.9k", shares: "490", comments: "31" },
    strategy: {
      hook: "Visual pattern interrupt: crystal-clear waterfall drone shot with text overlay 'Don't go to Munnar before seeing this.'",
      retention: "Pacing matches ambient forest sounds, shifting perspective from macro to drone.",
      cta: "Prompts users to save the reel for their next itinerary planning cycle.",
    }
  },
  {
    videoSource: "https://res.cloudinary.com/dkt9cyu1u/video/upload/v1767785790/Introducing_Jobzshala_A_unique_job_portal_built_to_support_jobseekers_across_the_globe_making_pgciej.mp4",
    href: "https://www.instagram.com/reel/C37wceLSy76/?igsh=OHZ5Y3kzaTRrcWV0",
    creator: {
      name: "jobzshala",
      avatar: "https://res.cloudinary.com/dkt9cyu1u/image/upload/v1767785943/Jobzshala_Logo-01_ktihz3.png?auto=format&fit=crop&w=100&q=80",
    },
    title: "Introducing Jobzshala Portal",
    category: "Brand Promos",
    stats: { likes: "2.7k", views: "60.8k", shares: "830", comments: "142" },
    strategy: {
      hook: "High-relatability trigger: 'How I sorted 150 job applications in under 5 minutes.'",
      retention: "Split-screen showcasing platform interface vs creator reacting in real-time.",
      cta: "Direct swipe-up link setup for immediate registration on the website portal.",
    }
  },
];

const faqs = [
  {
    question: "What is the difference between UGC and Influencer Marketing?",
    answer:
      "UGC (User Generated Content) focus is on authentic, high-converting content creators filming tailored assets for your brand's ad library or organic feed. You own the content rights. Influencer marketing relies purely on the influencer sharing content to their own existing audience for exposure.",
  },
  {
    question: "Do you handle the community management daily?",
    answer:
      "Absolutely. Our dedicated moderators manage comment threads, replies, incoming customer DMs, and outbound community engagement loops daily so your channels remain highly interactive and responsive.",
  },
  {
    question: "Can I use the UGC videos for paid advertising?",
    answer:
      "Yes, all custom UGC and reels created during our campaigns include full perpetual commercial usage rights, allowing you to run them as paid Meta, TikTok, or YouTube ads with zero extra licensing costs.",
  },
  {
    question: "How do you select and vet the creators?",
    answer:
      "We source creators from our private, curated network. Each creator undergoes rigorous checks on visual quality, audio fidelity, hook delivery, and historical retention performance matching your specific industry niche.",
  },
];

// --- Custom Components ---

const ComparisonRow = ({ label, us, them, check }: { label: string; us: string; them: string; check: boolean }) => (
  <div className="smm-compare-row">
    <div>{label}</div>
    <div className="us">
      {check && <CheckCircle2 size={18} />}
      <span>{us}</span>
    </div>
    <div className="them">{them === "X" ? <X size={18} /> : them}</div>
  </div>
);

const ServiceCard = ({ icon, title, description, benefits, delay }: { icon: ReactNode; title: string; description: string; benefits: string[]; delay: number }) => (
  <div className="gp-card goods-reveal" style={{ transitionDelay: `${delay}ms` }}>
    <div className="gp-card-icon">{icon}</div>
    <h3 className="gp-h3">{title}</h3>
    <p className="gp-muted">{description}</p>
    <ul className="gp-list">
      {benefits.map((b, i) => (
        <li key={i}>{b}</li>
      ))}
    </ul>
  </div>
);

export default function SocialAndUGC() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const [selectedClientCategory, setSelectedClientCategory] = useState<string>("All");

  const [activeVideoIdx, setActiveVideoIdx] = useState<number>(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(true);
  const [isVideoMuted, setIsVideoMuted] = useState<boolean>(true);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const videoPlayerRef = useRef<HTMLVideoElement>(null);

  const [simulatorMode, setSimulatorMode] = useState<"without" | "with">("with");

  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number }>>([]);
  const heartCounter = useRef<number>(0);

  const [followerCount, setFollowerCount] = useState<number>(12410);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = heartCounter.current++;
      const left = Math.random() * 80 + 10;
      const delay = Math.random() * 0.5;
      setHearts((prev) => [...prev, { id, left, delay }]);

      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== id));
      }, 3000);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const countInterval = setInterval(() => {
      setFollowerCount((prev) => {
        if (prev < 89203) {
          const diff = Math.floor(Math.random() * 450) + 150;
          return Math.min(prev + diff, 89203);
        }
        return 89203;
      });
    }, 150);

    return () => clearInterval(countInterval);
  }, []);

  useEffect(() => {
    const resetInterval = setInterval(() => {
      setFollowerCount(12410);
    }, 30000);
    return () => clearInterval(resetInterval);
  }, []);

  const handleTimeUpdate = () => {
    if (videoPlayerRef.current) {
      const current = videoPlayerRef.current.currentTime;
      const duration = videoPlayerRef.current.duration;
      if (duration) {
        setVideoProgress((current / duration) * 100);
      }
    }
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoPlayerRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const percentage = clickX / width;
      videoPlayerRef.current.currentTime = percentage * videoPlayerRef.current.duration;
      setVideoProgress(percentage * 100);
    }
  };

  const togglePlay = () => {
    if (videoPlayerRef.current) {
      if (isVideoPlaying) {
        videoPlayerRef.current.pause();
      } else {
        videoPlayerRef.current.play().catch(err => console.log(err));
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const toggleMute = () => {
    if (videoPlayerRef.current) {
      videoPlayerRef.current.muted = !isVideoMuted;
      setIsVideoMuted(!isVideoMuted);
    }
  };

  useEffect(() => {
    if (videoPlayerRef.current) {
      videoPlayerRef.current.load();
      const playPromise = videoPlayerRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsVideoPlaying(true);
        }).catch(() => {
          setIsVideoPlaying(false);
        });
      }
    }
    setVideoProgress(0);
  }, [activeVideoIdx]);

  const categories = ["All", "E-Commerce", "B2B & Tech", "Lifestyle & FMCG", "Education & Services"];
  const filteredClients = selectedClientCategory === "All"
    ? clientLogos
    : clientLogos.filter(client => client.category === selectedClientCategory);

  const active = ugcExamples[activeVideoIdx];

  return (
    <div className="goods-page">
      <Navbar />

      <main>
        <PageCover
          kicker="Next-Gen Social Portfolio"
          breadcrumb="Services / Social Media Management"
          title={<>Authentic Reels. <br /><em>Savage Scale.</em></>}
          description={
            <>
              We don&apos;t do boring corporate announcements. We build high-converting content engines combining{" "}
              <strong>organic strategy</strong> with native <strong>UGC creatives</strong> that print views and drive pipeline.
            </>
          }
          clip={6} variant="phone"
          primary={{ label: "Download SMM Offer", href: "/Growthzee_SMM_Offer.pdf" }}
          secondary={{ label: "Explore Video Reels", href: "#video-portfolio" }}
          feature={{ title: "Social Media Plans", subtitle: "From ₹14,999 / month", href: "/packages", clip: 5, tag: "Plans" }}
        />

        {/* --- HERO STATS + INTERACTIVE MOCKUP --- */}
        <section className="gp-section">
          <div className="gp-inner gp-split smm-hero-split">
            <div className="goods-reveal">
              <p className="gp-eyebrow"><Asterisk /> In-house studio</p>
              <h2 className="gp-h2">Content engines that <em>print views.</em></h2>
              <div className="gp-stats" style={{ marginTop: 32 }}>
                <div className="gp-stat"><strong>50M+ Views</strong><span>Organic Reach</span></div>
                <div className="gp-stat"><strong>100+ Brands</strong><span>Scaled Globally</span></div>
                <div className="gp-stat"><strong>In-house Studio</strong><span>End-to-end UGC</span></div>
              </div>
              <p style={{ marginTop: 28 }}>
                <a href="/Growthzee_SMM_Offer.pdf" download="Growthzee_SMM_Offer.pdf" className="gz-b gz-b-default">
                  Download SMM Offer <ArrowUpRight />
                </a>
              </p>
            </div>

            <div className="smm-phone-wrap goods-reveal">
              <div className="gp-floater" style={{ top: 30, left: -10, rotate: "-6deg", background: "var(--goods-white)", animationDelay: "0s" }}>
                <small>Live stats</small>
                <strong style={{ display: "block", fontSize: 18 }}>+5,290 hrs</strong>
                <small>Videos watched this month</small>
              </div>
              <div className="gp-floater" style={{ bottom: 30, right: -10, rotate: "5deg", background: "var(--goods-lime)", animationDelay: "1.2s" }}>
                <small>Global UGC</small>
                <strong style={{ display: "block", fontSize: 18 }}>180+ Creators</strong>
                <small>In private vetting pool</small>
              </div>

              <div className="smm-phone">
                <div className="smm-blueprint">
                  <div>
                    <span className="product-tag">Blueprint</span>{" "}
                    <small>GrowthZee Core Framework</small>
                  </div>
                  <h4>High-Retention Funnel</h4>
                  <div>
                    <p>0-3 Seconds: Hook Setup</p>
                    <small>High contrast visual interrupt matching user scroll patterns.</small>
                  </div>
                  <div>
                    <p>3-10 Seconds: Retention Beats</p>
                    <small>Sound design beats, fast zoom transitions, automated text logs.</small>
                  </div>
                  <div>
                    <p>10-15 Seconds: CTA Trigger</p>
                    <small>Contextual prompt matching DM automation codes for conversion.</small>
                  </div>
                  <small style={{ display: "flex", justifyContent: "space-between" }}>
                    Hover to explore feeds <ArrowUpRight size={14} />
                  </small>
                </div>

                <div className="smm-phone-top">
                  <span>9:41 AM</span>
                  <span>5G</span>
                </div>
                <div className="smm-phone-head">
                  <img
                    src="https://res.cloudinary.com/dkt9cyu1u/image/upload/v1767785945/GrowthZee_Final_Logo_White-01_ftuoqk.png?auto=format&fit=crop&w=100&q=80"
                    alt="Growthzee Profile"
                  />
                  <div style={{ flex: 1 }}>
                    <strong style={{ fontSize: 12 }}>growthzee</strong>
                    <small>Campaign Hub</small>
                  </div>
                  <Instagram size={16} />
                </div>
                <div className="smm-phone-stats">
                  <div><strong>492</strong><span>posts</span></div>
                  <div><strong style={{ color: "var(--goods-lime)" }}>{followerCount.toLocaleString()}</strong><span>followers</span></div>
                  <div><strong>411</strong><span>following</span></div>
                </div>
                <div className="smm-phone-post">
                  <div className="smm-hearts">
                    {hearts.map((h) => (
                      <motion.div
                        key={h.id}
                        initial={{ opacity: 0, y: 300, scale: 0.5 }}
                        animate={{ opacity: [0, 1, 1, 0], y: [300, 200, 100, 20], scale: [0.5, 1.2, 1, 0.6] }}
                        transition={{ duration: 2.2, ease: "easeOut", delay: h.delay }}
                        style={{ position: "absolute", bottom: 16, left: `${h.left}%` }}
                      >
                        <Heart size={20} color="var(--goods-pink)" fill="var(--goods-pink)" />
                      </motion.div>
                    ))}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 10, fontWeight: 700 }}>
                    <img src="https://res.cloudinary.com/dkt9cyu1u/image/upload/v1767785945/GrowthZee_Final_Logo_White-01_ftuoqk.png" alt="Avatar" style={{ width: 20, height: 20, borderRadius: "50%" }} />
                    growthzee
                    <span style={{ marginLeft: "auto", color: "var(--goods-lime)" }}>Sponsored</span>
                  </div>
                  <div className="smm-phone-media">
                    <img src="/Untitled-design-1 (4).png" alt="Product Mock" />
                    <span className="smm-phone-badge">UGC AD CAMPAIGN</span>
                    <div>
                      <TrendingUp size={22} color="var(--goods-lime)" />
                      Viral Optimization
                      <em>+380% ROAS</em>
                    </div>
                  </div>
                  <div className="smm-phone-meta">
                    <span style={{ display: "flex", gap: 10 }}>
                      <span style={{ display: "flex", gap: 3, alignItems: "center" }}><Heart size={13} fill="currentColor" /> 18.2K</span>
                      <span style={{ display: "flex", gap: 3, alignItems: "center" }}><MessageCircle size={13} /> 840</span>
                    </span>
                    <span className="lime" style={{ display: "flex", gap: 3, alignItems: "center" }}>94% Retention <Check size={12} /></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- CLIENT LOGO MARQUEE --- */}
        <section className="family-section">
          <div className="family-heading goods-reveal">
            <h2>
              Our Partner Ecosystem
              <span>✳</span>
            </h2>
            <p>Powering Brands Across the Globe</p>
          </div>
          {[0, 1].map((row) => (
            <div className={`family-marquee family-row-${row}`} key={row}>
              <div className="family-track">
                {[...clientLogos, ...clientLogos].map((client, idx) => (
                  <span className="family-person smm-logo-pill" key={`${row}-${idx}`}>
                    <img src={client.logo} alt={client.name} />
                    {client.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* --- CLIENT PORTFOLIO GRID (FILTERABLE) --- */}
        <section className="gp-section gp-gridbg">
          <div className="gp-inner">
            <div className="gp-head-center goods-reveal">
              <p className="gp-eyebrow"><Asterisk /> Who we grow</p>
              <h2 className="gp-h2">Client <em>Portfolio</em></h2>
              <p className="gp-lead">Filter and explore our client list, metrics achieved, and active platforms managed.</p>
            </div>

            <div className="smm-tabs-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedClientCategory(cat)}
                  className={`gp-pill ${selectedClientCategory === cat ? "gp-pill-active" : ""}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="gp-grid gp-grid-4">
              {filteredClients.map((client, i) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                  key={client.name}
                  className="gp-card smm-client"
                >
                  <div className="smm-client-logo">
                    <img src={client.logo} alt={client.name} />
                  </div>
                  <div className="smm-client-foot">
                    <span>{client.name}</span>
                    <span>{client.category}</span>
                  </div>

                  <div className="smm-client-over">
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <strong style={{ fontSize: 13 }}>{client.name}</strong>
                        <div style={{ display: "flex", gap: 6, opacity: 0.7 }}>
                          {client.platforms.map((platform) => {
                            if (platform === "instagram") return <Instagram key={platform} size={14} />;
                            if (platform === "linkedin") return <Linkedin key={platform} size={14} />;
                            if (platform === "youtube") return <Youtube key={platform} size={14} />;
                            return <ExternalLink key={platform} size={14} />;
                          })}
                        </div>
                      </div>
                      <p>{client.description}</p>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <small style={{ opacity: 0.55, textTransform: "uppercase", letterSpacing: ".1em", fontSize: 9 }}>Growth Matrix</small>
                      <span className="growth"><TrendingUp size={14} /> {client.growth}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- VIDEO REELS PLAYER --- */}
        <section id="video-portfolio" className="gp-section gp-dark" style={{ scrollMarginTop: 80 }}>
          <div className="gp-inner">
            <div className="gp-head goods-reveal">
              <div>
                <p className="gp-eyebrow"><Asterisk /> Video Reels Showcase</p>
                <h2 className="gp-h2">Creative Reels <em>&amp; UGC</em></h2>
                <p className="gp-lead">
                  Interact with the mobile player frame to play, pause, or mute. Click other reels to swap videos and see campaign details.
                </p>
              </div>
              <Link href="/portfolio" className="gz-b gz-b-outline">
                View Full Gallery <ArrowUpRight />
              </Link>
            </div>

            <div className="smm-player-grid">
              <div className="gp-card smm-player-main">
                <div>
                  <div className="smm-reel">
                    <video
                      ref={videoPlayerRef}
                      src={active.videoSource}
                      autoPlay
                      loop
                      muted={isVideoMuted}
                      playsInline
                      onTimeUpdate={handleTimeUpdate}
                      onClick={togglePlay}
                    />
                    <span className="smm-reel-live">Active</span>
                    {!isVideoPlaying && (
                      <div className="smm-reel-paused" onClick={togglePlay}>
                        <span><Play size={28} fill="currentColor" /></span>
                      </div>
                    )}
                    <div className="smm-reel-controls">
                      <div className="smm-reel-bar" onClick={handleTimelineClick}>
                        <div style={{ width: `${videoProgress}%` }} />
                      </div>
                      <div className="smm-reel-row">
                        <button onClick={togglePlay} aria-label={isVideoPlaying ? "Pause" : "Play"}>
                          {isVideoPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                        </button>
                        <div>
                          <span style={{ fontWeight: 700 }}>@{active.creator.name}</span>
                          <span style={{ opacity: 0.7, fontSize: 9 }}>{active.title}</span>
                        </div>
                        <button onClick={toggleMute} aria-label={isVideoMuted ? "Unmute" : "Mute"}>
                          {isVideoMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column" }}>
                  <div className="smm-creator">
                    <img src={active.creator.avatar} alt={active.creator.name} />
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <strong style={{ fontSize: 14 }}>@{active.creator.name}</strong>
                        <span className="product-tag">Creator Network</span>
                      </div>
                      <small className="gp-muted">{active.category}</small>
                    </div>
                  </div>
                  <h3 className="gp-h3">{active.title}</h3>

                  <div className="smm-strategy">
                    <div><small>Retention Hook</small><p>{active.strategy.hook}</p></div>
                    <div><small>Visual Editing &amp; Pacing</small><p>{active.strategy.retention}</p></div>
                    <div><small>Conversion CTA Framework</small><p>{active.strategy.cta}</p></div>
                  </div>

                  <div className="smm-reel-stats" style={{ marginTop: "auto" }}>
                    <div><small>Views</small><strong><Eye size={14} /> {active.stats.views}</strong></div>
                    <div><small>Likes</small><strong style={{ color: "var(--goods-pink)" }}><Heart size={14} fill="currentColor" /> {active.stats.likes}</strong></div>
                    <div><small>Comments</small><strong><MessageCircle size={14} /> {active.stats.comments}</strong></div>
                    <div><small>Shares</small><strong style={{ color: "var(--goods-lime)" }}><Share2 size={14} /> {active.stats.shares}</strong></div>
                  </div>

                  <a
                    href={active.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gz-b gz-b-default"
                    style={{ marginTop: 20, justifyContent: "center" }}
                  >
                    <Instagram size={16} /> View Original Reel on Instagram <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div className="smm-playlist">
                <small className="gp-muted" style={{ textTransform: "uppercase", letterSpacing: ".12em" }}>
                  Reels Playlist ({ugcExamples.length})
                </small>
                {ugcExamples.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveVideoIdx(idx)}
                    className={`smm-playlist-item ${activeVideoIdx === idx ? "active" : ""}`}
                  >
                    <div className="smm-playlist-thumb">
                      <video src={item.videoSource} muted playsInline />
                      <Play size={16} fill="currentColor" />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <small>@{item.creator.name}</small>
                      <h4>{item.title}</h4>
                      <div className="meta">
                        <span style={{ display: "flex", gap: 4, alignItems: "center" }}><Eye size={12} /> {item.stats.views}</span>
                        <span style={{ display: "flex", gap: 4, alignItems: "center" }}><Heart size={12} fill="currentColor" /> {item.stats.likes}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- LIVE PERFORMANCE ANALYTICS SIMULATOR --- */}
        <section className="gp-section">
          <div className="gp-inner">
            <div className="gp-card goods-reveal">
              <div className="gp-split" style={{ alignItems: "center" }}>
                <div>
                  <p className="gp-eyebrow"><Asterisk /> Growth Simulator</p>
                  <h3 className="gp-h2">Organic Traffic &amp; <em>Reach Simulator</em></h3>
                  <p className="gp-muted">
                    Compare the trajectory of social channels. With active content curation, video hooks, and daily community loops, we scale reach exponentially instead of flattening out.
                  </p>
                  <div className="smm-sim-toggle">
                    <button onClick={() => setSimulatorMode("without")} className={simulatorMode === "without" ? "on-without" : ""}>
                      Without GrowthZee
                    </button>
                    <button onClick={() => setSimulatorMode("with")} className={simulatorMode === "with" ? "on-with" : ""}>
                      With GrowthZee
                    </button>
                  </div>
                  <div className="smm-delta">
                    <div className="gp-card-icon" style={simulatorMode === "without" ? { background: "var(--goods-pink)" } : undefined}>
                      <TrendingUp size={22} />
                    </div>
                    <div>
                      <small className="gp-muted">Estimated Performance Delta</small>
                      <strong style={{ display: "block" }}>
                        {simulatorMode === "with" ? "+4.2X Organic Reach Scale" : "-85% Traction Loss"}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="smm-sim-chart">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <small style={{ opacity: 0.55, textTransform: "uppercase", letterSpacing: ".1em", fontSize: 10 }}>Average Monthly Reach</small>
                      <strong style={{ display: "block", fontSize: 24, fontWeight: 600 }}>
                        {simulatorMode === "with" ? "4.2M Accounts" : "180K Accounts"}
                      </strong>
                    </div>
                    <small style={{ opacity: 0.5, fontSize: 10 }}>SIMULATION_LOG_ON</small>
                  </div>
                  <div className="plot">
                    <div className="lines"><div /><div /><div /><div /></div>
                    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }} viewBox="0 0 100 40" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="gradient-growth" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--goods-lime)" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="var(--goods-lime)" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="gradient-flat" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--goods-pink)" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="var(--goods-pink)" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {simulatorMode === "with" && (
                        <>
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            d="M 0 35 Q 20 33 40 25 T 80 12 T 100 2"
                            fill="none"
                            stroke="var(--goods-lime)"
                            strokeWidth="2.5"
                          />
                          <motion.path
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.8 }}
                            d="M 0 35 Q 20 33 40 25 T 80 12 T 100 2 L 100 40 L 0 40 Z"
                            fill="url(#gradient-growth)"
                          />
                          <circle cx="100" cy="2" r="1.5" fill="var(--goods-lime)" />
                        </>
                      )}
                      {simulatorMode === "without" && (
                        <>
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1 }}
                            d="M 0 35 L 20 34 L 40 36 L 60 33 L 80 35 L 100 34"
                            fill="none"
                            stroke="var(--goods-pink)"
                            strokeWidth="2.5"
                          />
                          <motion.path
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.7 }}
                            d="M 0 35 L 20 34 L 40 36 L 60 33 L 80 35 L 100 34 L 100 40 L 0 40 Z"
                            fill="url(#gradient-flat)"
                          />
                          <circle cx="100" cy="34" r="1.5" fill="var(--goods-pink)" />
                        </>
                      )}
                    </svg>
                  </div>
                  <div className="months">
                    <span>Month 1</span><span>Month 2</span><span>Month 3</span><span>Month 4</span><span>Month 5</span><span>Month 6</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- ORGANIC METRICS OVERVIEW --- */}
        <section className="gp-section gp-lime">
          <div className="gp-inner">
            <div className="gp-head-center goods-reveal">
              <h2 className="gp-h2">Organic Baseline <span className="gp-tilt">Metrics</span></h2>
            </div>
            <div className="gp-grid gp-grid-3">
              {organicMetrics.map((m, i) => (
                <div key={i} className="gp-card goods-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="gp-card-num"><span>[0{i + 1}]</span>{m.icon}</div>
                  <div className="gp-stat">
                    <strong>{m.value}{m.unit}</strong>
                    <span>{m.title}</span>
                  </div>
                  <p className="gp-muted">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- ORGANIC SERVICES & BLUEPRINTS --- */}
        <section className="gp-section gp-white">
          <div className="gp-inner">
            <div className="gp-head goods-reveal">
              <div>
                <p className="gp-eyebrow"><Asterisk /> What we do</p>
                <h2 className="gp-h2">Our SMM <em>Framework</em></h2>
                <p className="gp-lead">Every package is designed to act as a structured engine with clear deliverables.</p>
              </div>
              <Link href="/packages" className="gz-b gz-b-outline">
                View plans <ArrowUpRight />
              </Link>
            </div>
            <div className="gp-grid gp-grid-2">
              <ServiceCard
                delay={0}
                icon={<Users size={22} />}
                title="Community Management & Loyalty"
                description="We represent your brand. We daily review comments, react to discussions, answer inbound queries, and build loops to convert scrolling traffic into recurring brand advocates."
                benefits={[
                  "Daily Comment/DM Moderation",
                  "Brand Voice & Sentiment Alignment",
                  "Outbound Niche Interaction Loops",
                  "FAQ Automation Setup",
                ]}
              />
              <ServiceCard
                delay={80}
                icon={<Repeat size={22} />}
                title="Organic Content Roadmapping"
                description="Consistency represents scale. We blueprint detailed visual schedules, write high-engagement hooks/copywriting scripts, and manage daily publishing schedules."
                benefits={[
                  "Multi-channel Content Calendar",
                  "High-conversion Caption Copywriting",
                  "Visual Feed Grid Curation",
                  "SEO Keywords & Tag Architectures",
                ]}
              />
            </div>
          </div>
        </section>

        {/* --- COMPARISON TABLE --- */}
        <section className="gp-section gp-dark">
          <div className="gp-inner">
            <div className="gp-head-center goods-reveal">
              <p className="gp-eyebrow"><Asterisk /> The difference</p>
              <h2 className="gp-h2">Why Choose <em>GrowthZee?</em></h2>
            </div>
            <div className="smm-compare-head">
              <div>Focus Deliverable</div>
              <div>GrowthZee Platform</div>
              <div>Traditional Agencies</div>
            </div>
            <div className="gp-rows goods-reveal">
              <ComparisonRow label="Contract Cost structure" us="Flat Retainer" them="$5k - $8k" check={true} />
              <ComparisonRow label="Content Delivery" us="Unlimited Scale" them="Limited Assets" check={true} />
              <ComparisonRow label="Turnaround Cycles" us="24-48 Hour Sprint" them="7-14 Days" check={true} />
              <ComparisonRow label="Team Architecture" us="Full Studio Sprint Squad" them="1 Freelancer" check={true} />
              <ComparisonRow label="Creator Sourcing Rights" us="Included & Vetted" them="Extra Fees" check={true} />
            </div>
          </div>
        </section>

        {/* --- FAQ SECTION --- */}
        <section className="gp-section">
          <div className="gp-inner" style={{ maxWidth: 880 }}>
            <div className="gp-head-center goods-reveal">
              <p className="gp-eyebrow"><Sparkles size={14} /> FAQ</p>
              <h2 className="gp-h2">Common <em>Questions</em></h2>
            </div>
            {faqs.map((faq, index) => (
              <div key={index} className={`gp-acc-item goods-reveal ${openFaqIndex === index ? "open" : ""}`}>
                <button
                  className="gp-acc-q"
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  aria-expanded={openFaqIndex === index}
                >
                  {faq.question}
                  <span className="gp-acc-icon"><Plus size={16} /></span>
                </button>
                {openFaqIndex === index && <div className="gp-acc-a">{faq.answer}</div>}
              </div>
            ))}
          </div>
        </section>

        {/* --- FINAL CALL TO ACTION --- */}
        <GoodsCta
          eyebrow="Launch Strategy"
          title="Ready to"
          accent="scale?"
          text="Stop throwing budgets into flat static ads. Let's install a dedicated content engine that converts organic attention into business revenue."
          action={{ label: "Book A Strategy Call", href: "https://calendly.com" }}
        />
      </main>
      <Footer />
    </div>
  );
}
