import { Instagram, MapPin, Phone, Clock } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-surface border-t border-border/60 pt-16 pb-8">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src="/favicon.ico" alt="Kaiser Fitness Club Logo" className="h-9 w-9 rounded-md" />
              <span className="font-display text-xl tracking-wide">KAISER<span className="text-primary">.</span></span>
            </div>
            <p className="text-sm text-foreground/60 leading-relaxed">
              Kaiser Fitness Club. El gym de Ciudadela donde realmente entrenás.
            </p>
          </div>

          <div>
            <h4 className="font-display uppercase text-sm tracking-widest text-primary mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                Av. Rivadavia 12590, Ciudadela
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+541100000000" className="hover:text-primary transition-colors">+54 11 0000-0000</a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="h-4 w-4 text-primary" />
                <a href="https://instagram.com/kaiser.ciudadela" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">@kaiser.ciudadela</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display uppercase text-sm tracking-widest text-primary mb-4">Horarios</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Lun–Vie: 07:00–22:00</li>
              <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Sábados: 08:00–18:00</li>
              <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-foreground/30" /> Domingos: cerrado</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display uppercase text-sm tracking-widest text-primary mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><a href="#beneficios" className="hover:text-primary transition-colors">Beneficios</a></li>
              <li><a href="#galeria" className="hover:text-primary transition-colors">Instalaciones</a></li>
              <li><a href="#servicios" className="hover:text-primary transition-colors">Servicios</a></li>
              <li><a href="#ubicacion" className="hover:text-primary transition-colors">Ubicación</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/60 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-foreground/45">
          <span>© {new Date().getFullYear()} Kaiser Fitness Club · Todos los derechos reservados.</span>
          <span>Hecho en Ciudadela 🇦🇷</span>
        </div>
      </div>
    </footer>
  );
};
