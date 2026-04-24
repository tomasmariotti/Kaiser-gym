import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import { SectionHeader } from "./Benefits";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Mariano G.",
    text: "Terrible gimnasio. Tiene un montón de máquinas nuevas y siempre hay lugar. Los profes te corrigen sin que tengas que pedirles nada.",
    rating: 5,
  },
  {
    name: "Carolina P.",
    text: "Ambiente súper tranquilo, sin esa onda pesada de otros gyms. Los profes LABURAN y se nota. Re recomendado para empezar.",
    rating: 5,
  },
  {
    name: "Lucas M.",
    text: "Excelente gym. Mucha ventilación, limpieza impecable y atención personalizada desde el primer día. Por la zona no hay otro mejor.",
    rating: 5,
  },
  {
    name: "Florencia S.",
    text: "Empecé hace dos meses y la diferencia se siente. Me hicieron una rutina pensada para mí y siempre que voy me preguntan cómo me siento.",
    rating: 5,
  },
];

export const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const { ref, visible } = useReveal<HTMLDivElement>();

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="testimonios" className="relative py-24 md:py-32 bg-background overflow-hidden">
      {/* decorative */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[80%] rounded-full bg-primary/10 blur-[120px]" />

      <div className="container relative">
        <SectionHeader
          eyebrow="Lo que dicen"
          title="4.8 estrellas en"
          highlight="reseñas reales."
          align="center"
        />

        <div ref={ref} className={cn("reveal max-w-3xl mx-auto", visible && "is-visible")}>
          <div className="relative rounded-2xl border border-border/70 bg-surface p-8 md:p-12 shadow-[var(--shadow-soft)]">
            <Quote className="absolute -top-6 left-8 h-12 w-12 text-primary opacity-90" />

            <div key={index} className="animate-fade-in">
              <div className="flex gap-1 mb-5 justify-center">
                {Array.from({ length: testimonials[index].rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-xl md:text-2xl text-center text-foreground/90 leading-relaxed font-light">
                “{testimonials[index].text}”
              </p>
              <div className="mt-8 text-center">
                <div className="font-display uppercase tracking-wider text-primary">{testimonials[index].name}</div>
                <div className="text-xs text-foreground/50 mt-1">Socio verificado · Google Reviews</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Ver reseña ${i + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === index ? "w-8 bg-primary" : "w-2 bg-border hover:bg-foreground/40"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
