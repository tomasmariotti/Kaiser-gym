import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./Benefits";
import g1 from "@/assets/gym-real-space.jpg";
import g2 from "@/assets/gym-real-dumbbells.jpg";
import g3 from "@/assets/gym-real-bench.jpg";
import g4 from "@/assets/gym-real-neon.jpg";
import g5 from "@/assets/gallery-trainer.jpg";
import g6 from "@/assets/gallery-cardio.jpg";

const items = [
  { src: g1, alt: "Salón principal del gimnasio Kaiser en Ciudadela", className: "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto" },
  { src: g2, alt: "Rack completo de mancuernas profesionales", className: "aspect-[3/4]" },
  { src: g6, alt: "Zona de cardio con cintas y bicicletas", className: "aspect-square" },
  { src: g4, alt: "Sala con iluminación neón y peso libre", className: "md:col-span-2 aspect-[16/9]" },
  { src: g3, alt: "Banco plano y zona de musculación", className: "aspect-[3/4]" },
  { src: g5, alt: "Profe asistiendo a un cliente", className: "aspect-square" },
];

export const Gallery = () => {
  return (
    <section id="galeria" className="relative py-24 md:py-32 bg-surface">
      <div className="container">
        <SectionHeader
          eyebrow="Instalaciones"
          title="Conocé el lugar"
          highlight="por dentro."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[240px] gap-3 md:gap-4">
          {items.map((it, i) => (
            <GalleryTile key={i} {...it} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const GalleryTile = ({
  src,
  alt,
  className,
  index,
}: {
  src: string;
  alt: string;
  className?: string;
  index: number;
}) => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 60}ms` }}
      className={cn(
        "reveal group relative overflow-hidden rounded-xl bg-background hover-zoom border border-border/60",
        className,
        visible && "is-visible"
      )}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
      <div className="absolute bottom-0 left-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all">
        <span className="text-xs uppercase tracking-widest text-primary font-bold">Kaiser</span>
      </div>
    </div>
  );
};
