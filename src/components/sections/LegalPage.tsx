import { Container } from "@/components/layout/Container";
import type { LegalDoc } from "@/content/legal";

interface LegalPageProps {
  doc: LegalDoc;
  updatedLabel: string;
}

export const LegalPage = ({ doc, updatedLabel }: LegalPageProps) => (
  <section className="pb-20 pt-20 md:pb-28 md:pt-28 lg:pt-32">
    <Container>
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-ink">
          {updatedLabel}: {doc.updated}
        </p>
        <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
          {doc.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {doc.intro}
        </p>

        <div className="mt-12 flex flex-col gap-10">
          {doc.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                {s.heading}
              </h2>
              <div className="mt-3 flex flex-col gap-3">
                {s.body.map((p, i) => (
                  <p
                    key={i}
                    className="text-base leading-relaxed text-muted-foreground"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  </section>
);
