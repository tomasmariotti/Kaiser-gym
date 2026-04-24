import { Dumbbell, Users, Wind, Flame } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const benefits = [
  { icon: Dumbbell, title: "Máquinas nuevas", text: "Equipamiento moderno y completo para todo tipo de entrenamiento." },
  { icon: Users, title: "Profes que te guían", text: "Te corrigen, te motivan y te ayudan de verdad. Nunca solo." },
  { icon: Wind, title: "Espacio ventilado", text: "Salón amplio y cómodo. Entrená sin sentirte apretado." },
  { icon: Flame, title: "Sin presión, sin egos", text: "Ambiente tranquilo donde cualquiera se siente bien." },
];

export const Benefits = () => {
  return (
    <section id="beneficios" className="relative py-24 md:py-32 bg-background">
      <div className="container">
        <SectionHeader
          eyebrow="Por qué Kaiser"
          title="Acá venís a entrenar."
          highlight="No a perder el tiempo."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {benefits.map((b, i) => (
            <BenefitCard key={b.title} {...b} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const BenefitCard = ({
  icon: Icon,
  title,
  text,
  index,
}: { icon: typeof Dumbbell; title: string; text: string; index: number }) => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
      className={cn(
        "reveal group relative rounded-xl border border-border/70 bg-surface p-7 hover-lift overflow-hidden",
        visible && "is-visible"
      )}
    >
      <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative">
        <div className="h-12 w-12 rounded-lg bg-primary/15 text-primary grid place-items-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="font-display text-2xl uppercase mb-2 tracking-wide">{title}</h3>
        <p className="text-sm text-foreground/65 leading-relaxed">{text}</p>
      </div>
    </div>
  );
};

export const SectionHeader = ({
  eyebrow,
  title,
  highlight,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  align?: "left" | "center";
  className?: string;
}) => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn(
        "reveal mb-14 md:mb-20 max-w-3xl",
        align === "center" && "mx-auto text-center",
        visible && "is-visible",
        className
      )}
    >
      {eyebrow && (
        <div className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-4">
          {eyebrow}
        </div>
      )}
      <h2 className="font-display uppercase text-4xl md:text-6xl lg:text-7xl leading-[0.95]">
        {title}
        {highlight && (
          <>
            {" "}
            <span className="text-primary">{highlight}</span>
          </>
        )}
      </h2>
    </div>
  );
};
