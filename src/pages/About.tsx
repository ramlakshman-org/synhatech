import { Layout } from "@/components/Layout";

const clients = [
  "Atlas & Co.",
  "Northstar Realty",
  "Ledger Finance",
  "Harbor Logistics",
  "Apex Clinics",
  "Studio Muse",
  "Rapid Freight",
  "Scout Recruiting",
];

const capabilities = [
  "Web Design",
  "Web Development",
  "WhatsApp Business API",
  "Conversational Automation",
  "Full-Stack Engineering",
  "SaaS Platforms",
  "AI & LLM Integration",
  "Google My Business Onboarding",
  "GMB Optimization",
  "Technical Strategy",
];

const About = () => {
  return (
    <Layout showEchelonFooter>
      <section className="container-wide py-16 md:py-24">
        <div className="max-w-3xl space-y-12">
          <div>
            <p className="text-label mb-6 accent-dot">About SYNHA Technologies</p>
            <h1 className="text-display mb-8 animate-fade-in-up">
              A small studio, <br />built for shipping.
            </h1>

            <div className="space-y-6 text-lg md:text-xl leading-relaxed text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <p>
                <span className="text-foreground">SYNHA Technologies</span> is an independent
                digital agency based in Chennai. We partner with founders and
                product teams to design and build the digital surfaces their
                business runs on.
              </p>
              <p>
                We work across five disciplines — websites, WhatsApp automations,
                full-stack applications, AI integrations, and Google My Business
                onboarding & optimization — usually in combination. The
                throughline is craft, speed, and a stubborn preference for
                shipping over slideware.
              </p>
              <p>
                Small team. Senior hands on every project. No middle layer.
              </p>
            </div>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-label mb-6">Selected Clients</h2>
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {clients.map((client) => (
                <li key={client} className="text-lg border-t border-separator pt-3">
                  {client}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <h2 className="text-label mb-6">Capabilities</h2>
            <div className="flex flex-wrap gap-3">
              {capabilities.map((area) => (
                <span
                  key={area}
                  className="text-sm border border-border px-4 py-2 font-mono uppercase tracking-widest"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
