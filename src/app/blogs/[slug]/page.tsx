import { getPostBySlug } from "@/lib/blog";
import { notFound } from "next/navigation";
import { ClientNavbar } from "@/components/client-navbar";
import { ClientFooter } from "@/components/client-footer";
import { BlogPostClientContent } from "@/components/blog-post-client-content";
import "../blogs.css";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

// Force dynamic rendering
export const dynamic = "force-dynamic";
export const revalidate = 0;

// Remove generateStaticParams to prevent static generation issues
// export async function generateStaticParams() {
//   const posts = await getPublishedPosts()
//   return posts.map((post) => ({
//     slug: post.slug,
//   }))
// }

// generateMetadata for SEO
export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : [],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post || post.status !== "published") {
    notFound();
  }

  return (
    <div id="blog-post" className="goods-page">
      <ClientNavbar />
      <BlogPostClientContent post={post} />
      <ClientFooter />
    </div>
  );
}
