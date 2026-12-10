import { Seo } from "@/components/Seo";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { CardGrid } from "@/components/CardGrid";
import { PageHero } from "@/sections/PageHero";
import { CtaBanner } from "@/sections/CtaBanner";
import { secteurs, nav } from "@/data/content";
import { t } from "@/lib/lang";

export default function Secteurs() {
  return (
    <>
      <Seo title={secteurs.seo.title} description={secteurs.seo.description} />
      <PageHero eyebrow={t("Secteurs", "Sectors")} h1={secteurs.hero.h1} accent={[t("adaptées", "tailored")]} align="center" />

      <section className="bg-paper py-[35px]">
        <Container>
          <CardGrid items={secteurs.items} columns={4} />
        </Container>
      </section>

      {secteurs.details.map((d, i) => (
        <section key={d.heading} className={cn("py-[35px]", i % 2 === 0 ? "bg-blue-50/60" : "bg-paper")}>
          <Container className="max-w-3xl">
            <SectionHeading className="mb-4">{d.heading}</SectionHeading>
            <Reveal>
              <p className="text-lg leading-relaxed text-ink-soft">{d.text}</p>
            </Reveal>
          </Container>
        </section>
      ))}

      <CtaBanner label={t("Demander un devis", "Request a quote")} to={nav.devisCta.href} />
    </>
  );
}
