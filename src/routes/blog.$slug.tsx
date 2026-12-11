import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-chrome";
import { EmergencyCTA } from "@/components/site-sections";
import { blogPosts } from "@/lib/site-content";
import heroImage from "@/assets/krn-hero-tanker.webp.asset.json";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = blogPosts.find((post) => post.slug === params.slug);
    if (!article) throw notFound();
    return article;
  },
  component: BlogArticlePage,
  head: ({ loaderData }) => {
    const title = loaderData?.title ?? "KRN septic tank service guide";
    const description =
      loaderData?.excerpt ?? "Service information from KRN Septic Tank Cleaning Services.";
    return {
      meta: [
        { title: `${title} | KRN` },
        { name: "description", content: description },
        { property: "og:title", content: `${title} | KRN` },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:image", content: heroImage.url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: `${title} | KRN` },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: heroImage.url },
      ],
      scripts: loaderData
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: loaderData.title,
                description: loaderData.excerpt,
                image: heroImage.url,
                articleSection: loaderData.category,
                author: { "@type": "Organization", name: "KRN Septic Tank Cleaning Services" },
                publisher: { "@type": "Organization", name: "KRN Septic Tank Cleaning Services" },
              }),
            },
          ]
        : [],
    };
  },
});

function BlogArticlePage() {
  const article = Route.useLoaderData();

  return (
    <SiteFrame>
      <main id="main-content">
        <article className="article-page">
          <header className="article-header">
            <div className="site-container article-header__inner">
              <Link className="article-back" to="/blog">
                <ArrowLeft aria-hidden="true" /> All guides
              </Link>
              <span className="eyebrow">{article.category}</span>
              <h1>{article.title}</h1>
              <p>{article.excerpt}</p>
            </div>
          </header>
          <div className="article-body site-container">
            <div className="article-body__lead">
              <p>{article.lead}</p>
            </div>
            <div className="article-body__sections">
              {article.sections.map((section, index) => (
                <section key={section.heading} className="article-step">
                  <span className="article-step__number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h2>{section.heading}</h2>
                    <p>{section.body}</p>
                  </div>
                </section>
              ))}
            </div>
            <div className="article-contact">
              <span className="eyebrow">Book a Cleaning</span>
              <h2>Need septic tank cleaning in Hyderabad?</h2>
              <p>Call us or send a message with your area and what work you need.</p>
              <Button asChild variant="secondary">
                <Link to="/contact">
                  Contact Us <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </article>
        <EmergencyCTA />
      </main>
    </SiteFrame>
  );
}
