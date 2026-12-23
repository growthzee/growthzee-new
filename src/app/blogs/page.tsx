import { getPublishedPosts } from "@/lib/blog";
import { ClientNavbar } from "@/components/client-navbar";
import { ClientFooter } from "@/components/client-footer";
import { ClientBlogWrapper } from "@/components/client-blog-wrapper";
import { BlogsHero } from "@/components/blogs-hero";
import { buildMetadata, pageSeo } from "@/lib/seo";
import "./blogs.css";

export const metadata = buildMetadata(pageSeo.blogs);

// Force dynamic rendering to prevent static generation issues
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function BlogsPage() {
  // Fetch published posts from database
  const posts = await getPublishedPosts();

  return (
    <div id="blogs" className="goods-page">
      <ClientNavbar />
      <BlogsHero />
      <section className="gp-section">
        <div className="gp-inner">
          <ClientBlogWrapper posts={posts} />
        </div>
      </section>
      <ClientFooter />
    </div>
  );
}
