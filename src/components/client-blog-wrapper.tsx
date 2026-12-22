"use client";

import Link from "next/link";
import { Asterisk, FileText } from "lucide-react";
import { BlogCard } from "./blog-card";
import type { BlogPost } from "@/lib/blog";

interface ClientBlogWrapperProps {
  posts: BlogPost[];
}

export function ClientBlogWrapper({ posts }: ClientBlogWrapperProps) {
  if (posts.length === 0) {
    return (
      <div id="blog-list" className="gp-head-center goods-reveal">
        <div className="gp-card-icon blogs-empty-icon">
          <FileText />
        </div>
        <h3 className="gp-h3">No Blog Posts Yet</h3>
        <p className="gp-lead">
          We&apos;re working on creating amazing content for you. Check back
          soon for our latest insights and articles!
        </p>
        <Link href="/admin" className="gz-b gz-b-default blogs-empty-cta">
          Create First Post
        </Link>
      </div>
    );
  }

  return (
    <div id="blog-list">
      <div className="gp-head">
        <div>
          <div className="gp-eyebrow goods-reveal"><Asterisk /> Journal</div>
          <h2 className="gp-h2 goods-reveal">
            Fresh from the <em>blog.</em>
          </h2>
        </div>
      </div>
      <div className="gp-grid gp-grid-3 blogs-grid">
        {posts.map((post, index) => (
          <BlogCard
            key={post.id}
            slug={post.slug}
            title={post.title}
            description={post.excerpt}
            image={post.coverImage || "/placeholder.svg?height=300&width=500"}
            date={post.publishedAt || post.createdAt || ""}
            author={post.author}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
