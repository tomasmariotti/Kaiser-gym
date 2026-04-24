import { Button } from "@/components/ui/button";
import { Phone, Instagram, ArrowRight } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

export const FinalCTA = () => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="cta" className="relative py-24 md:py-36 overflow-hidden bg-background">
      <div className="absolute inset-0 bg-grid opacity-[0.06]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-primary/20 blur-[140px]" />

      <div className="container relative">
        <div
          ref={ref}
          className={cn(
            "reveal max-w-4xl mx-auto text-center rounded-3xl border border-primary/40 bg-surface/80 backdrop-blur p-10 md:p-16 shadow-[var(--shadow-soft)]",
            visible && "is-visible"
          )}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/15 text-primary px-4 py-1.5 text-xs font-bold uppercase tracking-widest mb-6">
            Empezá ahora
          </div>

          <h2 className="font-display uppercase text-5xl md:text-7xl lg:text-8xl leading-[0.92]">
            ¿Listo para
            <br />
            <span className="text-primary">empezar?</span>
          </h2>

          <p className="mt-6 text-lg text-foreground/70 max-w-xl mx-auto">
            Pasá una vez y te das cuenta. Te mostramos el lugar, te explicamos cómo trabajamos y
            arrancás cuando quieras.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="tel:+541100000000">
                <Phone className="h-5 w-5" /> Llamar ahora
              </a>
            </Button>
            <Button variant="outlineGlow" size="xl" asChild>
              <a href="https://instagram.com/kaiser.ciudadela" target="_blank" rel="noopener noreferrer">
                <Instagram className="h-5 w-5" /> Ver Instagram
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="mt-10 text-sm text-foreground/55">
            Desde <span className="font-display text-2xl text-foreground">$39.000</span> por mes · Sin permanencia
          </div>
        </div>
      </div>
    </section>
  );
};
