import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articles } from "@/lib/content";
import { ArticleView } from "@/components/ArticleView";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.intro,
  };
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  return <ArticleView slug={slug} />;
}

export default function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="surface-stone py-32 text-center font-mono text-xs uppercase tracking-[0.18em] text-[#555555]">
          Loading article…
        </div>
      }
    >
      <ArticleContent params={params} />
    </Suspense>
  );
}
