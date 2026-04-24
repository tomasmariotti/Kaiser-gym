import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export const FloatingCall = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="tel:+541100000000"
      aria-label="Llamar a Kaiser Fitness Club"
      className={cn(
        "fixed bottom-6 right-6 z-50 h-14 w-14 md:h-16 md:w-16 rounded-full bg-primary text-primary-foreground grid place-items-center shadow-[0_15px_40px_-10px_hsl(var(--primary)/0.7)] transition-all duration-300 animate-pulse-glow",
        show ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-90 pointer-events-none"
      )}
    >
      <Phone className="h-6 w-6 md:h-7 md:w-7" />
    </a>
  );
};
