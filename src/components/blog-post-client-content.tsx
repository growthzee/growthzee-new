"use client";

import Link from "next/link";
import { GoodsCta, PageCover, callLink } from "@/components/goods";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import type { BlogPost } from "@/lib/blog";

interface BlogPostClientContentProps {
  post: BlogPost;
}

export function BlogPostClientContent({ post }: BlogPostClientContentProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  // Get fallback image URL
  const getFallbackImage = () => {
    return `/api/placeholder?width=800&height=400&text=${encodeURIComponent(
      post.title
    )}`;
  };

  // Get image source with fallback
  const getImageSrc = () => {
    if (
      imageError ||
      !post.coverImage ||
      post.coverImage.includes("/placeholder.svg")
    ) {
      return getFallbackImage();
    }
    return post.coverImage;
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const byline = `By ${post.author} on ${new Date(
    post.publishedAt || post.createdAt || ""
  ).toLocaleDateString()}`;

  return (
    <>
      <PageCover
        kicker="Blog"
        breadcrumb="GrowthZee / Blogs"
        clip={1} variant="split"
        title={post.title}
        description={byline}
        primary={{ label: "Book a free call", href: callLink }}
        secondary={{ label: "All articles", href: "/blogs" }}
      />
      <section className="gp-section">
        <article className="blogs-article">
          <Link href="/blogs" className="gz-b gz-b-ghost blogs-back">
            <ChevronLeft size={16} />
            Back to Blogs
          </Link>
          <div className="blogs-article-head goods-reveal">
            <h1 className="gp-h2">{post.title}</h1>
            <p className="gp-muted">{byline}</p>
          </div>
          <div className="blogs-article-cover goods-reveal">
            {imageLoading && <div className="blogs-card-loading">Loading image...</div>}
            <img
              src={getImageSrc() || "/placeholder.svg"}
              alt={post.title}
              onError={handleImageError}
              onLoad={handleImageLoad}
              style={{ display: imageLoading ? "none" : "block" }}
            />
          </div>
          <div
            className="prose prose-lg max-w-none blogs-prose"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </section>
      <GoodsCta title="Liked this read?" accent="Let's grow together." />
    </>
  );
}
