import { Reveal } from "@/components/motion/Reveal";
import { StatsBand } from "@/components/ui/StatsBand";
import { getSettings } from "@/lib/queries";

export async function Stats() {
  const { stats } = await getSettings();
  return (
    <section className="container-page">
      <Reveal>
        <StatsBand title="Caring for Meerut for over 25 years" stats={stats} />
      </Reveal>
    </section>
  );
}
