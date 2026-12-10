import { Seo } from "@/components/Seo";
import { Container } from "@/components/Container";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { FlowLine } from "@/components/FlowLine";
import { PageHero } from "@/sections/PageHero";
import { CtaBanner } from "@/sections/CtaBanner";
import { cartographiePatrimoniale, nav } from "@/data/content";
import { t } from "@/lib/lang";

export default function CartographiePatrimoniale() {
  return (
    <>
      <Seo title={cartographiePatrimoniale.seo.title} description={cartographiePatrimoniale.seo.description} />
      <PageHero
        eyebrow={t("Cartographie patrimoniale", "Asset mapping")}
        h1={cartographiePatrimoniale.hero.h1}
        accent={[t("mémoire technique", "technical memory")]}
        body={cartographiePatrimoniale.hero.body}
        image="/img/accueil/patrimonial.png"
      />

      <section className="bg-paper py-[35px]">
        <Container className="max-w-[2000px] text-center">
          <SectionHeading align="center">{cartographiePatrimoniale.evolutive.heading}</SectionHeading>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-5xl text-lg leading-relaxed text-ink-soft">
              {cartographiePatrimoniale.evolutive.body}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-blue-50/60 py-[35px]">
        {/* Container élargi à 1500px pour que les 5 étapes du flux tiennent
           sur une seule ligne au lieu de revenir à la ligne. */}
        <Container className="max-w-[2000px]">
          <FlowLine steps={cartographiePatrimoniale.flow} className="justify-center" />
        </Container>
      </section>

      {cartographiePatrimoniale.details.map((d, i) => (
        <section key={d.heading} className={cn("py-[35px]", i % 2 === 0 ? "bg-blue-50/60" : "bg-paper")}>
          <Container className="max-w-3xl">
            <SectionHeading className="mb-4">{d.heading}</SectionHeading>
            <Reveal>
              <p className="text-lg leading-relaxed text-ink-soft">{d.text}</p>
            </Reveal>
          </Container>
        </section>
      ))}

      <CtaBanner label={cartographiePatrimoniale.cta} to={nav.devisCta.href} />
    </>
  );
}
