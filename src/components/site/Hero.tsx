import heroImg from "@/assets/hero-gym.jpg";
import { Button } from "@/components/ui/button";
import { ChevronDown, ArrowRight } from "lucide-react";

export const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      {/* Background image with parallax-ish fixed effect */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Persona entrenando con barra en Kaiser Fitness Club Ciudadela"
          className="h-full w-full object-cover scale-105"
          fetchPriority="high"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-grid opacity-[0.07]" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-radial)" }} />
      </div>

      {/* Content */}
      <div className="relative container min-h-screen flex flex-col justify-center pt-28 pb-20">
        <div className="max-w-4xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Gimnasio en Ciudadela · Zona Oeste
          </div>

          <h1 className="font-display uppercase text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-foreground leading-[0.9]">
            Entrená en serio.
            <br />
            <span className="text-primary">Sentite mejor.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg md:text-xl text-foreground/75 leading-relaxed">
            El gimnasio en Ciudadela con mejor ambiente, máquinas nuevas y profes que realmente te ayudan.
            Sin presión, sin egos. Solo vos y tu progreso.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="#cta">
                Empezá hoy <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="outlineGlow" size="xl" asChild>
              <a href="#galeria">Ver instalaciones</a>
            </Button>
          </div>

          {/* Inline social proof */}
          <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4">
            <div>
              <div className="font-display text-3xl text-primary">4.8★</div>
              <div className="text-xs uppercase tracking-wider text-foreground/60">Reseñas Google</div>
            </div>
            <div className="h-10 w-px bg-border hidden sm:block" />
            <div>
              <div className="font-display text-3xl">+500</div>
              <div className="text-xs uppercase tracking-wider text-foreground/60">Socios activos</div>
            </div>
            <div className="h-10 w-px bg-border hidden sm:block" />
            <div>
              <div className="font-display text-3xl">15h</div>
              <div className="text-xs uppercase tracking-wider text-foreground/60">Abierto cada día</div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#beneficios"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/60 hover:text-primary transition-colors"
          aria-label="Desplazate hacia abajo"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="h-10 w-6 rounded-full border border-foreground/30 grid place-items-start p-1">
            <span className="h-2 w-1 rounded-full bg-primary animate-scroll-indicator" />
          </div>
          <ChevronDown className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
};
