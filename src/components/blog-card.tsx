"use client";

import Link from "next/link";
import { ArrowUpRight, Calendar, User, Clock } from "lucide-react";
import { useState } from "react";

interface BlogCardProps {
  slug: string;
  title: string;
  description: string;
  image: string;
  date: string;
  author: string;
  index: number;
}

export function BlogCard({
  slug,
  title,
  description,
  image,
  date,
  author,
  index,
}: BlogCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  // Calculate reading time based on description length
  const readingTime = Math.ceil(description.length / 200) || 1;

  // Format date
  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  // Get fallback image URL
  const getFallbackImage = () => {
    return `/api/placeholder?width=500&height=300&text=${encodeURIComponent(
      "Blog Image"
    )}`;
  };

  // Get image source with fallback
  const getImageSrc = () => {
    if (imageError || !image || image.includes("/placeholder.svg")) {
      return getFallbackImage();
    }
    return image;
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  return (
    <Link
      href={`/blogs/${slug}`}
      className="gp-media-card blogs-card goods-reveal"
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <div className="blogs-card-media">
        {imageLoading && <div className="blogs-card-loading">Loading...</div>}
        <img
          src={getImageSrc() || "/placeholder.svg"}
          alt={title}
          onError={handleImageError}
          onLoad={handleImageLoad}
          style={{ display: imageLoading ? "none" : "block" }}
        />
      </div>

      <div className="gp-media-caption blogs-card-caption">
        <div className="blogs-card-meta">
          <span>
            <Calendar size={13} />
            {formatDate(date)}
          </span>
          <span>
            <Clock size={13} />
            {readingTime} min read
          </span>
        </div>

        <h3>{title}</h3>
        <p>{description}</p>

        <div className="blogs-card-foot">
          <span>
            <User size={13} />
            {author}
          </span>
          <span className="product-tag">
            Read more <ArrowUpRight size={12} />
          </span>
        </div>
      </div>
    </Link>
  );
}
