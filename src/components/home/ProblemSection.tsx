import { businessProblems, problemSection } from "@/data/problems";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProblemSection() {
  return (
    <section
      className="border-b border-border py-16 sm:py-20"
      aria-labelledby="problems-heading"
    >
      <Container>
        <SectionHeading
          id="problems-heading"
          title={problemSection.title}
          description={problemSection.description}
        />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {businessProblems.map((problem) => (
            <li
              key={problem}
              className="flex gap-3 border-l-2 border-naki-amber/70 pl-4 text-base text-foreground/90"
            >
              <span>{problem}</span>
            </li>
          ))}
        </ul>

        <p className="mt-12 font-display text-2xl text-naki-green-dark sm:text-3xl">
          {problemSection.transition}
        </p>
      </Container>
    </section>
  );
}
