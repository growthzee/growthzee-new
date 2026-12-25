"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Asterisk, Bell, MoveUpRight, Sparkles } from "lucide-react";
import { GoodsFooter, GoodsHeader, ProductRail, ReferenceMedia, callLink, serviceClips, type RailItem } from "@/components/goods";

const serviceList: RailItem[] = [
  { name: "Performance Marketing", category: "Paid growth", clip: 3, tag: "Most booked", href: "/performance-marketing" },
  { name: "Social Media Handling (Organic)", category: "Content & community", clip: 2, tag: "From ₹14,999", href: "/social-media-management", blue: true },
  { name: "Website & Web Design", category: "Design & build", clip: 1, tag: "Explore", href: "/website-design" },
  { name: "SEO Optimization", category: "Organic search", clip: 4, tag: "Explore", href: "/seo", blue: true },
  { name: "Ecommerce Management", category: "Stores & marketplaces", clip: 7, tag: "Explore", href: "/ecommerce-management" },
];

const services = serviceList.map((s) => ({ ...s, source: serviceClips[s.href] }));

const plans: RailItem[] = [
  { name: "Social Media Plans", category: "From ₹14,999 / month", clip: 3, tag: "View plans", href: "/packages" },
  { name: "Performance Plans", category: "Meta, Google & marketplaces", clip: 5, tag: "View plans", href: "/packages" },
  { name: "Growth Suite", category: "Ad creative plans", clip: 6, tag: "View plans", href: "/packages" },
  { name: "Standalone Services", category: "Listings, A+ content, tracking", clip: 0, tag: "View plans", href: "/packages" },
];

const channels = ["Meta Ads", "Google Ads", "Shopify", "Amazon", "Flipkart", "Reels & Content", "SEO"];

const heroVideo = {
  video: "/home/hero-banner.mp4",
  mobileVideo: "/home/hero-banner-mobile.mp4",
  poster: "/home/hero-banner.jpg",
};

export default function GrowthHome() {
  const [category, setCategory] = useState(0);

  const previewLines = [
    "Every rupee of ad spend, accounted for.",
    "Make something worth sharing.",
    "Sites that look sharp and sell harder.",
    "Get found by people ready to buy.",
    "Run the store. Grow the store.",
  ];


  return (
    <div className="goods-page">
      <GoodsHeader />

        <main>
          <section id="top" className="goods-cover">
            <ReferenceMedia source={heroVideo} className="cover-film" alt="Spinning gallery of GrowthZee ad creatives" />
            <div className="cover-shade" />
            <div className="cover-kicker">Independent growth agency. Extraordinary energy.</div>
            <div className="cover-copy">
              <h1>
                Growth marketing.
                <br />
                Made to <em>move.</em>
              </h1>
              <p>
                Ads, content, websites and stores
                <br />
                run by one team that owns your growth.
              </p>
              <a href="#glow" className="gz-b gz-b-default cover-cta">
                Explore services
                <ArrowUpRight />
              </a>
            </div>
            <Link href="/packages" className="gz-b cover-feature">
              <ReferenceMedia index={4} alt="Social Media Plans preview" />
              <div>
                <span>Social Media Plans</span>
                <small>From ₹14,999 / month</small>
              </div>
              <span className="product-tag staff-tag">New</span>
              <ArrowUpRight />
            </Link>
            <span className="cover-counter">01 / 05</span>
          </section>

          <section id="glow" className="goods-section glow-section">
            <h2 className="section-title goods-reveal">
              <Sparkles />
              Ready to Grow
            </h2>
            <ProductRail items={services} label="services" />
          </section>

          <section id="landed" className="goods-section landed-section">
            <h2 className="section-title goods-reveal">
              <Bell />
              In the Spotlight
            </h2>
            <div className="landed-grid">
              {[services[0], services[1]].map((s, i) => (
                <Link href={s.href} className="landed-item goods-reveal" key={s.name}>
                  <ReferenceMedia index={s.clip} source={s.source} alt={s.name} />
                  <span className="creator-credit">
                    <span className="avatar-letter">GZ</span>
                    GrowthZee {i === 0 ? "Performance" : "Social"} Team
                  </span>
                  <div className="landed-caption">
                    <small>{s.category}</small>
                    <h3>{s.name}</h3>
                  </div>
                  <span className="landed-arrow"><ArrowUpRight /></span>
                </Link>
              ))}
            </div>
          </section>

          <section className="recognition-section">
            <div className="award-field" aria-hidden="true">
              <span className="award award-one">Meta</span>
              <span className="award award-two">GOOGLE<br />ADS</span>
              <span className="award award-three"><Asterisk />Shopify</span>
              <span className="award award-four">amazon</span>
              <span className="award award-five">Flipkart</span>
            </div>
            <div className="recognition-copy goods-reveal">
              <p>Platforms You Know. Results You Notice</p>
              <h2>
                Built on the channels
                <br />
                where buyers live.
              </h2>
              <span>From the first ad to the final checkout.</span>
            </div>
          </section>

          <section id="library" className="library-section">
            <div className="library-label">
              What we do <Asterisk />
            </div>
            <div className="library-layout">
              <div className="category-list">
                {services.map((s, i) => (
                  <button key={s.name} onClick={() => setCategory(i)} aria-pressed={category === i} className={category === i ? "category-active" : ""}>
                    <span>{s.name}</span>
                    <MoveUpRight />
                  </button>
                ))}
              </div>
              <div className="category-preview">
                <ReferenceMedia key={category} index={services[category].clip} source={services[category].source} alt={`${services[category].name} preview`} />
                <p>{previewLines[category]}</p>
                <Link href={services[category].href}>
                  Take a closer look
                  <ArrowUpRight />
                </Link>
              </div>
            </div>
          </section>

          <section id="free" className="free-section goods-section">
            <h2 className="free-title goods-reveal">
              <span>PLANS</span> built for every stage.
            </h2>
            <ProductRail items={plans} label="plans" />
          </section>

          <section id="community" className="community-section">
            <div className="community-collage" aria-hidden="true">
              {[3, 5, 6, 4, 7, 2].map((clip, i) => (
                <div key={i} className={`collage-item collage-${i}`}>
                  <ReferenceMedia index={clip} alt="" />
                </div>
              ))}
            </div>
            <div className="community-copy goods-reveal">
              <span>Made by GrowthZee</span>
              <h2>
                Work that
                <br />
                moves product.
              </h2>
              <p>
                Real brands, real launches.
                <br />
                All grown with a little creative spark.
              </p>
              <Link href="/portfolio" className="gz-b gz-b-outline">
                Explore case studies
                <ArrowUpRight />
              </Link>
            </div>
          </section>

          <section className="newsletter-band">
            <Asterisk />
            <h2>Your free strategy call is one message away</h2>
            <a href={callLink} target="_blank" rel="noopener noreferrer" className="gz-b gz-b-default">
              Book now
              <ArrowUpRight />
            </a>
          </section>

          <section id="family" className="family-section">
            <div className="family-heading goods-reveal">
              <h2>
                Every channel.
                <br />
                One team<span>✳</span>
              </h2>
              <p>
                No juggling five agencies. One team that
                <br />
                plans, builds and scales it all together.
              </p>
            </div>
            {[0, 1].map((row) => (
              <div className={`family-marquee family-row-${row}`} key={row}>
                <div className="family-track">
                  {Array.from({ length: 2 }, (_, repeat) =>
                    channels.map((name, i) => (
                      <Link href="/services" className="family-person" key={`${repeat}-${name}`}>
                        <span className={`family-avatar avatar-${i % 4}`}>
                          {name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </span>
                        {name}
                        <ArrowUpRight size={14} />
                      </Link>
                    )),
                  )}
                </div>
              </div>
            ))}
          </section>

          <section className="story-section goods-reveal">
            <span>It started with a simple idea.</span>
            <h2>
              One team that owns your entire growth.
              <br />
              From the first ad to the final checkout.
            </h2>
            <Link href="/about-us" className="gz-b gz-b-outline">
              Why we do it
              <ArrowUpRight />
            </Link>
            <div className="story-stamp">
              <Asterisk />
              <span>Made with<br />growth guts.</span>
            </div>
          </section>

          <section className="access-section">
            <span>Now or never</span>
            <h2>
              Good marketing.
              <br />
              <em>No limits.</em>
            </h2>
            <p>One growth team. Every channel that matters.</p>
            <a href={callLink} target="_blank" rel="noopener noreferrer" className="gz-b gz-b-default">
              Book a free call
              <ArrowUpRight />
            </a>
          </section>
        </main>

      <GoodsFooter />
    </div>
  );
}
