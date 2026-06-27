import { Link } from "react-router-dom";

interface FooterProps {
  variant?: "default" | "echelon";
}

export function Footer({ variant = "default" }: FooterProps) {
  const currentYear = new Date().getFullYear();

  if (variant === "echelon") {
    return (
      <footer className="border-t border-separator mt-auto">
        <div className="container-wide py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="space-y-3">
              <p className="text-label">Studio</p>
              <div className="text-sm text-foreground space-y-1">
                <p>Chennai, TN</p>
                <p>India</p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-label">Navigate</p>
              <div className="text-sm space-y-1">
                <Link to="/work" className="block text-foreground hover:text-accent transition-colors">Work</Link>
                <Link to="/about" className="block text-foreground hover:text-accent transition-colors">About</Link>
                <Link to="/contact" className="block text-foreground hover:text-accent transition-colors">Contact</Link>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-label">Contact</p>
              <div className="text-sm text-foreground space-y-1">
                <a href="mailto:synhatech@gmail.com" className="block hover:text-accent transition-colors">
                  synhatech@gmail.com
                </a>
                <a href="https://wa.me/919999999999" className="block hover:text-accent transition-colors">
                  WhatsApp us
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-label">Legal</p>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>© {currentYear} SYNHA Technologies</p>
                <p>All rights reserved</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-separator overflow-hidden py-6 md:py-8">
          <div className="flex whitespace-nowrap animate-marquee">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="font-display text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] font-bold text-foreground mx-8 sm:mx-12"
              >
                SYNHA<span className="text-accent">.</span>
              </span>
            ))}
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-separator">
      <div className="container-wide py-12 md:py-16">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="space-y-4">
            <p className="font-display text-lg sm:text-xl font-semibold flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-accent shrink-0" />
              SYNHA Technologies
            </p>
            <p className="text-muted-foreground text-sm">
              Websites · WhatsApp · Full-stack · AI · GMB
            </p>
          </div>

          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link to="/work" className="hover-highlight">Work</Link>
            <Link to="/about" className="hover-highlight">About</Link>
            <Link to="/contact" className="hover-highlight">Contact</Link>
          </div>

          <div className="text-sm text-muted-foreground">
            <p>© {currentYear} SYNHA Technologies</p>
            <p className="mt-1">Chennai, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
