import { Card } from "../ui/Card";
import { Section } from "../ui/Section";
import { sectionIds } from "../../lib/site";
import type { PackagesContent } from "../../types/content";

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="mt-4 grid gap-x-10 gap-y-2 sm:grid-cols-2">
      {features.map((feature) => (
        <li
          key={feature}
          className="flex items-baseline gap-3 text-sm leading-7"
        >
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-accent"
          />
          {feature}
        </li>
      ))}
    </ul>
  );
}

export function Packages({ content }: { content: PackagesContent }) {
  return (
    <Section id={sectionIds.packages} title={content.title}>
      <div className="grid gap-5 md:grid-cols-2">
        {content.packages.map((plan) => (
          <Card
            key={plan.name}
            tone={plan.recommendedLabel ? "accent" : "plain"}
            className="p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <h3 className="text-2xl font-semibold leading-tight tracking-tight">
                {plan.name}
              </h3>
              {plan.recommendedLabel && (
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-accent">
                  {plan.recommendedLabel}
                </span>
              )}
            </div>
            <p
              className={`mt-4 text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl ${plan.recommendedLabel ? "text-white" : "text-accent"}`}
            >
              {plan.price}
            </p>
            {/* {plan.intro && <p className="mt-4 font-semibold leading-7">{plan.intro}</p>} */}
            <p className="mt-3 text-base leading-7">{plan.description}</p>
          </Card>
        ))}
      </div>
      <div className="mt-8 sm:mt-10">
        <h3 className="text-xl font-semibold tracking-tight">
          {content.sharedLabel}
        </h3>
        <FeatureList features={content.sharedFeatures} />
      </div>
      <div className="mt-8 border-t border-border pt-6">
        <h3 className="text-xl font-semibold tracking-tight">
          {content.extras.title}
        </h3>
        <p className="mt-3 text-xs font-semibold tracking-[0.16em] text-muted">
          {content.extras.label}
        </p>
        <FeatureList features={content.extras.features} />
      </div>
    </Section>
  );
}
