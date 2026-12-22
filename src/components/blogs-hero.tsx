"use client";

import { PageCover, callLink } from "@/components/goods";

export function BlogsHero() {
  return (
    <PageCover
      kicker="Blogs"
      breadcrumb="GrowthZee / Insights"
      clip={5} variant="strip"
      title={
        <>
          Explore Our Latest <em>Insights</em>
        </>
      }
      description="Dive into our articles on web development, AI, design, and more. Stay updated with the latest trends and best practices."
      primary={{ label: "Read the latest", href: "#blog-list" }}
      secondary={{ label: "Book a free call", href: callLink }}
    />
  );
}
