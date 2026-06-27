import { Layout } from "@/components/Layout";
import { Mail, MessageCircle, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <Layout showEchelonFooter>
      <section className="container-wide py-16 md:py-24 min-h-[calc(100vh-200px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="space-y-12">
            <div>
              <p className="text-label mb-6 accent-dot">Contact</p>
              <h1 className="text-display mb-6 animate-fade-in-up">
                Let's build<br />
                something<span className="text-accent">.</span>
              </h1>
              <p className="text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                Tell us about your project. We reply within one business day.
              </p>
            </div>

            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <a
                href="mailto:synhatech@gmail.com"
                className="flex items-center gap-4 text-lg hover-highlight group border-b border-separator pb-4"
              >
                <Mail size={20} className="text-muted-foreground group-hover:text-accent transition-colors" />
                <span>synhatech@gmail.com</span>
              </a>

              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-lg hover-highlight group border-b border-separator pb-4"
              >
                <MessageCircle size={20} className="text-muted-foreground group-hover:text-accent transition-colors" />
                <span>WhatsApp — +91 99999 99999</span>
              </a>

              <div className="flex items-center gap-4 text-lg text-muted-foreground border-b border-separator pb-4">
                <MapPin size={20} />
                <span>Chennai, Tamil Nadu — India</span>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-32 space-y-8">
            <div className="border border-separator p-8 md:p-10">
              <p className="text-label mb-6">What to expect</p>
              <ol className="space-y-6">
                {[
                  { n: "01", t: "Discovery call", d: "A 30-minute chat to understand scope, goals, and constraints." },
                  { n: "02", t: "Proposal", d: "A clear plan — deliverables, timeline, and a fixed price." },
                  { n: "03", t: "Ship", d: "Weekly demos. Production-quality code. Live in weeks, not quarters." },
                ].map((step) => (
                  <li key={step.n} className="flex gap-6">
                    <span className="font-mono text-sm text-accent pt-1">{step.n}</span>
                    <div>
                      <p className="font-display text-lg font-semibold">{step.t}</p>
                      <p className="text-muted-foreground mt-1">{step.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
