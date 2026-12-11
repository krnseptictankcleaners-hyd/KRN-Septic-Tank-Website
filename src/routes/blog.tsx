import { createFileRoute, Link, Outlet, useMatch } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { SiteFrame } from "@/components/site-chrome";
import { SpotlightCard } from "@/components/motion-primitives";
import { EmergencyCTA, PageIntro } from "@/components/site-sections";
import { blogPosts } from "@/lib/site-content";
import heroImage from "@/assets/krn-hero-tanker.webp.asset.json";

export const Route = createFileRoute("/blog")({
  component: BlogRouteComponent,
  head: () => ({
    meta: [
      { title: "Septic Tank Service Guides | KRN Hyderabad" },
      {
        name: "description",
        content:
          "Read practical service guides from KRN about septic tank cleaning, emptying and septic waste management in Hyderabad.",
      },
      { property: "og:title", content: "KRN Septic Tank Service Guides" },
      {
        property: "og:description",
        content: "Helpful details about septic tank cleaning and waste management in Hyderabad.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "KRN Septic Tank Service Guides" },
      {
        name: "twitter:description",
        content: "Helpful details about septic tank cleaning and waste management in Hyderabad.",
      },
      { name: "twitter:image", content: heroImage.url },
    ],
  }),
});

function BlogRouteComponent() {
  const articleMatch = useMatch({ from: "/blog/$slug", shouldThrow: false });

  if (articleMatch) {
    return <Outlet />;
  }

  return <BlogPage />;
}

function BlogPage() {
  return (
    <SiteFrame>
      <main id="main-content">
        <PageIntro
          eyebrow="Helpful Guides"
          title="Simple tips about septic tank cleaning."
          description="Easy guides to help you know how our cleaning visit works and what to share when booking."
        />
        <section className="site-section blog-page-section">
          <div className="site-container blog-card-grid">
            {blogPosts.map((post) => (
              <SpotlightCard key={post.slug} className="blog-card-shell">
                <Link
                  className="blog-card blog-card--featured"
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                >
                  <span className="eyebrow">{post.category}</span>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <span className="text-link">
                    Read guide <ArrowUpRight aria-hidden="true" />
                  </span>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </section>
        <EmergencyCTA />
      </main>
    </SiteFrame>
  );
}
