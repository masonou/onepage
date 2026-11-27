import { Card } from "../ui/Card";
import { Section } from "../ui/Section";
import { sectionIds } from "../../lib/site";
import type { PackagesContent } from "../../types/content";

type PackagesProps = {
  content: PackagesContent;
};

export function Packages({ content }: PackagesProps) {
  return (
    <Section
      id={sectionIds.packages}
      title={content.title}
      description={content.description}
    >
      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {content.packages.map((item) => (
          <Card
            key={item.name}
            className={`flex h-full flex-col gap-6 p-8 ${item.recommendedLabel ? "border-accent ring-1 ring-accent" : ""}`}
            tone="plain"
          >
            <div className="space-y-3">
              {item.recommendedLabel ? (
                <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                  {item.recommendedLabel}
                </span>
              ) : null}
              <h3 className="text-2xl font-semibold leading-tight tracking-tight text-foreground">
                {item.name}
              </h3>
              {item.bestFor ? <p className="text-sm leading-6 text-muted">{item.bestFor}</p> : null}
              {item.price ? <p className="text-lg font-semibold text-accent">{item.price}</p> : null}
              {item.contentCondition ? (
                <p className="text-base font-bold leading-7 text-foreground">{item.contentCondition}</p>
              ) : null}
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                {item.includesLabel}
              </p>
              <ul className="space-y-3">
                {item.includes.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-7 text-foreground"
                  >
                    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              {item.description ? <p className="text-base leading-7 text-foreground">{item.description}</p> : null}
            </div>
          </Card>
        ))}
      </div>

      {content.note ? <p className="mt-8 max-w-4xl text-sm leading-7 text-muted">{content.note}</p> : null}
    </Section>
  );
}
