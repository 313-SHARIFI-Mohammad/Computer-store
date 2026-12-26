import site from "../data/site.json";
import PageHeader from "../components/PageHeader";
import Reveal from "../components/Reveal";

export default function About() {
  return (
    <>
      <PageHeader title={site.about.title} subtitle={site.about.lead} />

      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="display text-2xl font-bold leading-relaxed sm:text-3xl">{site.about.lead}</p>
            <div className="mt-8 space-y-5 text-neutral-400">
              {site.about.paragraphs.map((text, i) => <p key={i} className="leading-loose">{text}</p>)}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid gap-4 sm:grid-cols-2">
              {site.about.stats.map(([value, label], i) => (
                <div key={i} className="rounded-3xl border border-neutral-800 bg-neutral-900 p-6">
                  <p className="display text-2xl font-bold text-amber-200 sm:text-3xl">{value}</p>
                  <p className="mt-2 text-sm text-neutral-400">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <section className="mt-24 border-t border-neutral-800 pt-16">
          <h2 className="display text-3xl font-bold sm:text-4xl">{site.why.title}</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {site.why.items.map(([title, text], i) => (
              <Reveal key={title} delay={i * 120}>
                <div className="border-t border-amber-200 pt-4">
                  <h3 className="display text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-neutral-400">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-neutral-800 pt-16">
          <h2 className="display text-3xl font-bold sm:text-4xl">پرسش‌های رایج</h2>
          <div className="mt-8 max-w-3xl space-y-3">
            {site.about.faq.map(([question, answer], i) => (
              <details key={i} className="group rounded-2xl border border-neutral-800 bg-neutral-900 p-5">
                <summary className="cursor-pointer list-none font-bold transition group-hover:text-amber-200">{question}</summary>
                <p className="mt-3 text-sm leading-loose text-neutral-400">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
