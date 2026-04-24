import { useEffect } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Benefits } from "@/components/site/Benefits";
import { Gallery } from "@/components/site/Gallery";
import { Testimonials } from "@/components/site/Testimonials";
import { Services } from "@/components/site/Services";
import { Schedule } from "@/components/site/Schedule";
import { Location } from "@/components/site/Location";
import { FinalCTA } from "@/components/site/FinalCTA";
import { Footer } from "@/components/site/Footer";
import { FloatingCall } from "@/components/site/FloatingCall";

const Index = () => {
  useEffect(() => {
    document.title = "Kaiser Fitness Club · Gimnasio en Ciudadela, Zona Oeste";

    const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta(
      "description",
      "Kaiser Fitness Club: gimnasio en Ciudadela con máquinas nuevas, profes que te guían y mejor ambiente de la zona oeste. Desde $39.000/mes."
    );
    setMeta("og:title", "Kaiser Fitness Club · Gimnasio en Ciudadela", "property");
    setMeta("og:description", "Entrená en serio, sentite mejor. El gym con mejor ambiente de Ciudadela.", "property");
    setMeta("og:type", "website", "property");

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.origin + "/";

    // JSON-LD LocalBusiness / HealthClub
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "HealthClub",
      name: "Kaiser Fitness Club",
      image: window.location.origin + "/og-image.jpg",
      "@id": window.location.origin + "/",
      url: window.location.origin + "/",
      telephone: "+54-11-0000-0000",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. Rivadavia 12590",
        addressLocality: "Ciudadela",
        addressRegion: "Buenos Aires",
        addressCountry: "AR",
      },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "22:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "18:00" },
      ],
      sameAs: ["https://instagram.com/kaiser.ciudadela"],
      aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", reviewCount: "120" },
    };
    let script = document.getElementById("ld-json") as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "ld-json";
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(jsonLd);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Benefits />
      <Gallery />
      <Testimonials />
      <Services />
      <Schedule />
      <Location />
      <FinalCTA />
      <Footer />
      <FloatingCall />
    </main>
  );
};

export default Index;
