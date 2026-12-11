import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articleCategoryLabels, articleHref, articles } from "@/data/insights";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/utils";

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });

/** Editorial insights preview: one lead story and two compact ones. */
export function HomeInsights() {
  const [lead, ...rest] = articles;
  return (
    <Section id="insights" tone="paper">
      <SectionHeading
        index="10"
        eyebrow="Insights"
        title={
          <>
            Notes from the <em>nursery</em> and beyond.
          </>
        }
        lead="Practical guidance on plant care, healthy saplings, garden design and smarter growing."
        aside={
          <TextLink href="/insights" tone="leaf">
            All insights
          </TextLink>
        }
        className="mb-14"
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        {[lead, ...rest].map((a, i) => {
          const isLead = i === 0;
          return (
            <Reveal key={a.slug} delay={i * 120} className={cn(isLead ? "lg:col-span-6 lg:row-span-2" : "lg:col-span-6")}>
              <Link
                href={articleHref(a.slug)}
                className={cn("group grid gap-6", !isLead && "sm:grid-cols-[minmax(0,14rem)_1fr] sm:items-center")}
              >
                <div className={cn("relative overflow-hidden rounded-card bg-line", isLead ? "aspect-[16/11]" : "aspect-[4/3]")}>
                  <Image
                    src={a.cover.src}
                    alt={a.cover.alt}
                    fill
                    sizes={isLead ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 640px) 14rem, 100vw"}
                    className="img-zoom object-cover"
                  />
                </div>
                <div>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/55">
                    <span className="label-caps text-leaf-ink">{articleCategoryLabels[a.category]}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={a.publishedAt}>{dateFormat.format(new Date(a.publishedAt))}</time>
                    <span aria-hidden="true">·</span>
                    <span>{a.readingMinutes} min read</span>
                  </p>
                  <h3
                    className={cn(
                      "mt-3 font-display tracking-[-0.02em] transition-colors duration-300 group-hover:text-leaf-ink",
                      isLead ? "text-display-md" : "text-xl leading-snug",
                    )}
                  >
                    {a.title}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="ml-1 inline size-5 -translate-y-0.5 opacity-0 transition-all duration-500 ease-brand group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </h3>
                  {isLead ? <p className="mt-3 max-w-lg text-ink/65">{a.excerpt}</p> : null}
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
