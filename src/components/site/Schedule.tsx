import { SectionHeader } from "./Benefits";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";
import { Clock, CheckCircle2 } from "lucide-react";

const schedule = [
  { day: "Lunes a Viernes", hours: "07:00 — 22:00", open: true },
  { day: "Sábados", hours: "08:00 — 18:00", open: true },
  { day: "Domingos", hours: "Cerrado", open: false },
];

export const Schedule = () => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="horarios" className="relative py-24 md:py-32 bg-background">
      <div className="container">
        <SectionHeader
          eyebrow="Horarios"
          title="Vení cuando"
          highlight="te quede mejor."
        />

        <div ref={ref} className={cn("reveal grid lg:grid-cols-2 gap-8 items-center", visible && "is-visible")}>
          <div className="rounded-2xl border border-border/70 bg-surface overflow-hidden">
            {schedule.map((s, i) => (
              <div
                key={s.day}
                className={cn(
                  "flex items-center justify-between px-6 md:px-8 py-6 transition-colors hover:bg-surface-2",
                  i !== schedule.length - 1 && "border-b border-border/60"
                )}
              >
                <div className="flex items-center gap-4">
                  <Clock className={cn("h-5 w-5", s.open ? "text-primary" : "text-foreground/30")} />
                  <span className="font-medium text-base md:text-lg">{s.day}</span>
                </div>
                <span
                  className={cn(
                    "font-display text-xl md:text-2xl tracking-wide",
                    s.open ? "text-foreground" : "text-foreground/40"
                  )}
                >
                  {s.hours}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/15 text-primary px-4 py-2 text-xs font-bold uppercase tracking-widest">
              <CheckCircle2 className="h-4 w-4" /> Horarios amplios
            </div>
            <h3 className="font-display uppercase text-3xl md:text-4xl leading-tight">
              15 horas abiertos, todos los días hábiles.
            </h3>
            <p className="text-foreground/65 leading-relaxed">
              Vení antes del laburo, en el almuerzo o después de cenar. Tenés tiempo de sobra para entrenar
              tranquilo, sin amontonarte. Los sábados también te esperamos hasta las 18h.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <Stat value="07h" label="Apertura" />
              <Stat value="22h" label="Cierre" />
              <Stat value="6/7" label="Días" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="rounded-xl border border-border/60 bg-surface p-4 text-center">
    <div className="font-display text-3xl text-primary">{value}</div>
    <div className="text-[10px] uppercase tracking-widest text-foreground/55 mt-1">{label}</div>
  </div>
);
