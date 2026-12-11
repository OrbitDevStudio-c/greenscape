"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { articleCategoryLabels, articles } from "@/data/insights";
import { clearHash, enquireAbout, useHashTarget } from "@/lib/hash";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" });

/** Reads a plant care guide in place when the hash is `#guide-<slug>`. */
export function GuideReader() {
  const [slug, setSlug] = useState<string | null>(null);
  useHashTarget(
    "guide",
    useCallback((s: string) => {
      if (articles.some((a) => a.slug === s)) setSlug(s);
    }, []),
  );
  const close = useCallback(() => {
    setSlug(null);
    clearHash();
  }, []);
  const article = articles.find((a) => a.slug === slug) ?? null;

  return (
    <Modal open={article !== null} onClose={close} label={article?.title ?? "Guide"} size="lg">
      {article ? (
        <article>
          <div className="relative aspect-[16/9] sm:aspect-[21/9]">
            <Image src={article.cover.src} alt={article.cover.alt} fill sizes="(min-width: 640px) 900px, 100vw" className="animate-hero-settle object-cover" />
          </div>
          <div className="mx-auto max-w-2xl px-6 py-10 sm:px-10 sm:py-14">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/65">
              <span className="label-caps text-leaf-ink">{articleCategoryLabels[article.category]}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedAt}>{dateFormat.format(new Date(article.publishedAt))}</time>
              <span aria-hidden="true">·</span>
              <span>{article.readingMinutes} min read</span>
            </p>
            <h2 className="mt-4 text-display-lg">{article.title}</h2>
            <p className="mt-5 text-lead text-ink/70">{article.excerpt}</p>
            <div className="mt-10 space-y-5 text-[1.0625rem] leading-[1.75] text-ink/80">
              {article.body.map((block, i) => {
                if (block.type === "h3")
                  return (
                    <h3 key={i} className="pt-4 font-display text-2xl tracking-[-0.02em] text-ink">
                      {block.text}
                    </h3>
                  );
                if (block.type === "ul")
                  return (
                    <ul key={i} className="space-y-2 pl-5 marker:text-leaf [list-style:disc]">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                return <p key={i}>{block.text}</p>;
              })}
            </div>
            <div className="mt-12 flex flex-col items-start gap-4 rounded-card bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-display text-lg">Need help choosing the right plants?</p>
              <Button
                variant="solid"
                withIcon
                onClick={() => {
                  close();
                  enquireAbout("Plant selection advice");
                }}
              >
                Ask our team
              </Button>
            </div>
          </div>
        </article>
      ) : null}
    </Modal>
  );
}
