import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { projects } from "@/data/projects";

const services = [
  {
    no: "01",
    title: "Websites",
    desc: "Marketing sites, landing pages, and bespoke storefronts engineered for speed, search, and conversion.",
  },
  {
    no: "02",
    title: "WhatsApp Automations",
    desc: "Chatbots, broadcast, and CRM-connected flows on the WhatsApp Business API — built for scale and compliance.",
  },
  {
    no: "03",
    title: "Full-Stack Applications",
    desc: "Custom SaaS, internal tools, and dashboards. Modern stack, type-safe end to end, shipped in weeks not quarters.",
  },
  {
    no: "04",
    title: "AI Integrations",
    desc: "LLM-powered chat, RAG pipelines, and agentic workflows woven into your existing product and operations.",
  },
  {
    no: "05",
    title: "Google My Business",
    desc: "GMB onboarding, profile setup, and ongoing optimization — regular posts, reviews, and listings management to keep you visible in local search.",
  },
];

const Index = () => {
  const featured = projects.slice(0, 4);

  return (
    <Layout showEchelonFooter>
      {/* HERO */}
      <section className="container-wide pt-12 md:pt-20 pb-24 md:pb-32">
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-end">
          <div className="col-span-12 md:col-span-9">
            <p className="text-label mb-8 accent-dot">
              Independent agency · Chennai, India
            </p>
            <h1 className="text-display leading-[0.95]">
              Ideas that <br />
              ship<span className="text-accent">.</span>
            </h1>
          </div>
          <div className="col-span-12 md:col-span-3 md:pb-6">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              We design and build websites, WhatsApp automations, full-stack
              apps, AI integrations, and Google My Business optimization for
              teams that move fast.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-6 text-sm uppercase tracking-widest font-mono hover:text-accent transition-colors"
            >
              Start a project <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <section className="border-y border-separator overflow-hidden py-4">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="font-mono text-xs md:text-sm uppercase tracking-[0.3em] text-muted-foreground mx-8"
            >
              Websites <span className="text-accent">/</span> WhatsApp Automations <span className="text-accent">/</span> Full-Stack Apps <span className="text-accent">/</span> AI Integrations <span className="text-accent">/</span> Google My Business <span className="text-accent">/</span>
            </span>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="container-wide py-24 md:py-32">
        <div className="flex items-baseline justify-between mb-16">
          <h2 className="text-headline">What we do</h2>
          <p className="text-label hidden md:block">Services / 2025</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-separator">
          {services.map((s) => (
            <div
              key={s.no}
              className="group border-b border-separator md:[&:nth-child(odd)]:border-r p-8 md:p-12 hover:bg-secondary transition-colors duration-300"
            >
              <div className="flex items-start gap-6">
                <span className="font-mono text-sm text-muted-foreground pt-2">
                  {s.no}
                </span>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-display font-semibold mb-4 group-hover:text-accent transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-md">
                    {s.desc}
                  </p>
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-muted-foreground group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-all"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="container-wide pb-24 md:pb-32">
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="text-headline">Selected work</h2>
          <Link
            to="/work"
            className="text-sm uppercase tracking-widest font-mono hover:text-accent transition-colors inline-flex items-center gap-2"
          >
            All projects <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {featured.map((p, i) => (
            <Link
              key={p.id}
              to={`/work/${p.id}`}
              className={`group block ${i % 2 === 1 ? "md:mt-16" : ""}`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary mb-4">
                <img
                  src={p.coverImage}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              </div>
              <div className="flex items-baseline justify-between">
                <div>
                  <h3 className="font-display text-xl md:text-2xl font-semibold group-hover:text-accent transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-label mt-1">{p.category}</p>
                </div>
                <span className="font-mono text-sm text-muted-foreground">{p.year}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-separator">
        <div className="container-wide py-24 md:py-32 text-center">
          <p className="text-label mb-8 accent-dot inline-block">Have a project?</p>
          <h2 className="text-display mb-10">
            Let's build <br className="md:hidden" />
            your vision<span className="text-accent">.</span>
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 text-sm uppercase tracking-widest font-mono border border-foreground px-8 py-4 hover:bg-foreground hover:text-background transition-colors"
          >
            Start a project <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
