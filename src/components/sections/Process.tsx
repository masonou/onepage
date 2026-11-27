import { Container } from "../ui/Container";
import { sectionIds } from "../../lib/site";
import type { ProcessContent } from "../../types/content";

export function Process({ content }: { content: ProcessContent }) {
  return (
    <section
      id={sectionIds.process}
      className="scroll-mt-28 bg-surface py-16 sm:py-20"
    >
      <Container className="grid items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            {content.title}
          </h2>
          {/* <p className="mt-4 max-w-md text-base leading-8 text-muted">{content.description}</p> */}
        </div>
        <ol>
          {content.steps.map((step, index) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[2.75rem_1fr] gap-4 pb-8 before:absolute before:inset-y-0 before:left-5.5 before:w-px before:bg-accent last:pb-0 last:before:hidden sm:gap-6"
            >
              <span
                aria-hidden="true"
                className="relative grid size-11 place-items-center rounded-full bg-accent text-sm font-semibold text-white"
              >
                {index + 1}
              </span>
              <div className="pt-2">
                <h3 className="text-lg font-semibold leading-7">
                  {step.title}
                </h3>
                <p className="mt-1 text-base leading-7 text-muted">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
