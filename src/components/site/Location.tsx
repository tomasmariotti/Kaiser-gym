import { SectionHeader } from "./Benefits";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Phone, Instagram } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const ADDRESS = "Av. Rivadavia 12590, Ciudadela, Buenos Aires";
const MAP_QUERY = encodeURIComponent(ADDRESS);

export const Location = () => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="ubicacion" className="relative py-24 md:py-32 bg-surface">
      <div className="container">
        <SectionHeader
          eyebrow="Ubicación"
          title="Estamos a la vuelta"
          highlight="de tu casa."
        />

        <div ref={ref} className={cn("reveal grid lg:grid-cols-5 gap-6", visible && "is-visible")}>
          <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-border/70 bg-background h-[360px] md:h-[480px]">
            <iframe
              title="Ubicación Kaiser Fitness Club"
              src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
              className="h-full w-full grayscale-[40%] contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="lg:col-span-2 rounded-2xl border border-border/70 bg-background p-7 md:p-9 flex flex-col">
            <div className="flex items-start gap-4 mb-6">
              <div className="h-11 w-11 rounded-lg bg-primary/15 text-primary grid place-items-center shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display uppercase text-2xl tracking-wide mb-1">Kaiser Ciudadela</h3>
                <p className="text-foreground/70">{ADDRESS}</p>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-foreground/70 mb-8">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> A metros del Acceso Oeste</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> Conexión directa con varias líneas de colectivo</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> Estacionamiento en la zona</li>
            </ul>

            <div className="mt-auto flex flex-col gap-3">
              <Button variant="hero" asChild>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="h-4 w-4" /> Cómo llegar
                </a>
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outlineGlow" asChild>
                  <a href="tel:+541100000000"><Phone className="h-4 w-4" /> Llamar</a>
                </Button>
                <Button variant="outlineGlow" asChild>
                  <a href="https://instagram.com/kaiser.ciudadela" target="_blank" rel="noopener noreferrer">
                    <Instagram className="h-4 w-4" /> Instagram
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
