import type { Metadata } from "next";

export const SITE_URL = "https://growthzee.com";
export const SITE_NAME = "GrowthZee";

export const OG_IMAGE = {
  url: `${SITE_URL}/images/og-growthzee.jpg`,
  width: 1200,
  height: 630,
  alt: "GrowthZee digital marketing agency",
};

type SeoEntry = { path: string; title: string; description: string };

/** Search titles (aim for under 60 characters) and descriptions (under 160). */
export const pageSeo = {
  home: {
    path: "/",
    title: "GrowthZee | Digital Marketing Agency in Raipur, India",
    description:
      "GrowthZee helps brands grow with performance marketing, social media, SEO, web design and ecommerce management. Book a free strategy call.",
  },
  services: {
    path: "/services",
    title: "Digital Marketing Services | GrowthZee",
    description:
      "Performance marketing, social media handling, website design, SEO and ecommerce management, all from one team. Explore GrowthZee's services.",
  },
  packages: {
    path: "/packages",
    title: "Digital Marketing Packages & Pricing | GrowthZee",
    description:
      "Compare GrowthZee packages for social media, performance marketing and ad creatives. Social media management plans start at ₹14,999 per month.",
  },
  portfolio: {
    path: "/portfolio",
    title: "Case Studies & Portfolio | GrowthZee",
    description:
      "See websites, Shopify stores, SEO projects and brand designs by GrowthZee, with a closer look at the work behind each client project.",
  },
  socialMedia: {
    path: "/social-media-management",
    title: "Social Media Management Services | GrowthZee",
    description:
      "Organic Instagram and Facebook management with reels, creative posts, UGC and content planning. Build a consistent brand with GrowthZee.",
  },
  performance: {
    path: "/performance-marketing",
    title: "Performance Marketing Agency | GrowthZee",
    description:
      "Meta and Google Ads managed around your return on ad spend, from audit and strategy to launch and scaling. Get a free audit from GrowthZee.",
  },
  seo: {
    path: "/seo",
    title: "SEO Services in India | GrowthZee",
    description:
      "Technical SEO, keyword research, content and link building to help your business rank for local and global searches. Get a free SEO audit.",
  },
  website: {
    path: "/website-design",
    title: "Website Design & Development | GrowthZee",
    description:
      "Custom websites, Shopify stores and web apps designed to load fast, work on mobile and turn visitors into customers. Start your project today.",
  },
  ecommerce: {
    path: "/ecommerce-management",
    title: "Ecommerce Management Services | GrowthZee",
    description:
      "Amazon, Flipkart and Meesho account management covering listings, ads, brand stores and inventory. Let GrowthZee run and grow your store.",
  },
  leads: {
    path: "/lead-generation",
    title: "Lead Generation Services | GrowthZee",
    description:
      "Qualified leads for real estate and high-ticket services through Meta and Google Ads, landing pages and lead filtering. Fill your pipeline.",
  },
  partners: {
    path: "/growthzee-partners",
    title: "Launch Partner Program for D2C Brands | GrowthZee",
    description:
      "An end-to-end performance marketing and ecommerce growth program for startup D2C brands. See what's included and how the partnership works.",
  },
  about: {
    path: "/about-us",
    title: "About Us | GrowthZee",
    description:
      "Meet GrowthZee, a digital marketing and web agency based in Raipur, India. Learn about our journey, mission, vision and values.",
  },
  teams: {
    path: "/teams",
    title: "Our Team | GrowthZee",
    description:
      "Meet the marketers, designers and developers behind GrowthZee, and see the culture and values that shape how we work with brands.",
  },
  contact: {
    path: "/contact",
    title: "Contact Us | GrowthZee",
    description:
      "Talk to GrowthZee about your next campaign, website or store. Call or WhatsApp +91 99638 32825, or email support@growthzee.com.",
  },
  blogs: {
    path: "/blogs",
    title: "Digital Marketing Blog | GrowthZee",
    description:
      "Articles on digital marketing, SEO, web development, design and AI from the GrowthZee team, with practical tips for growing your brand.",
  },
} satisfies Record<string, SeoEntry>;

/** Full metadata for a page: search title, canonical URL and social share card. */
export function buildMetadata({
  path,
  title,
  description,
  image,
  type = "website",
}: SeoEntry & { image?: string | null; type?: "website" | "article" }): Metadata {
  const images = image ? [{ url: image, alt: title }] : [OG_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
