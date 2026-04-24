import { Dumbbell, HeartPulse, ClipboardList, LineChart } from "lucide-react";
import { SectionHeader } from "./Benefits";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Dumbbell,
    title: "Musculación completa",
    text: "Toda la zona de pesas libres y máquinas guiadas para trabajar cada grupo muscular.",
  },
  {
    icon: HeartPulse,
    title: "Zona cardio",
    text: "Cintas, bicicletas y elípticos. Para entrar en calor o quemar lo que necesites.",
  },
  {
    icon: ClipboardList,
    title: "Rutinas personalizadas",
    text: "Plan armado para tu objetivo: bajar de peso, ganar masa o mantenerte activo.",
  },
  {
    icon: LineChart,
    title: "Seguimiento básico",
    text: "Los profes te chequean cada cierto tiempo para ajustar tu rutina y sumar progreso.",
  },
];

export const Services = () => {
  return (
    <section id="servicios" className="relative py-24 md:py-32 bg-surface">
      <div className="container">
        <SectionHeader
          eyebrow="Servicios"
          title="Todo lo que necesitás"
          highlight="bajo un mismo techo."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({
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
        "reveal group relative rounded-xl border border-border/60 bg-background p-7 overflow-hidden transition-all duration-300 hover:border-primary/60",
        visible && "is-visible"
      )}
    >
      {/* gradient accent on hover */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-primary-glow scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

      <Icon className="h-8 w-8 text-primary mb-5 transition-transform duration-300 group-hover:scale-110" />
      <h3 className="font-display text-xl uppercase tracking-wide mb-2">{title}</h3>
      <p className="text-sm text-foreground/65 leading-relaxed">{text}</p>
    </div>
  );
};
