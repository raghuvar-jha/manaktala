import { Reveal } from "@/components/motion/Reveal";
import { StatsBand } from "@/components/ui/StatsBand";
import { getSettings } from "@/lib/queries";

export async function Stats() {
  const { stats } = await getSettings();
  return (
    <section className="container-page">
      <Reveal>
        <StatsBand
          title="Caring for Meerut since 2000"
          text="A NABH accredited, family-run eye and maternity centre in Arya Nagar."
          stats={stats}
        />
      </Reveal>
    </section>
  );
}
