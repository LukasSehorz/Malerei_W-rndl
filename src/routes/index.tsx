import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { TrustBar } from "@/components/landing/TrustBar";
import { Leistungen } from "@/components/landing/Leistungen";
import { Ablauf } from "@/components/landing/Ablauf";
import { UeberUns } from "@/components/landing/UeberUns";
import { Bewertungen } from "@/components/landing/Bewertungen";
import { CtaBand } from "@/components/landing/CtaBand";
import { Kontakt } from "@/components/landing/Kontakt";
import { Footer } from "@/components/landing/Footer";
import { MobileCta } from "@/components/landing/MobileCta";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Leistungen />
        <Ablauf />
        <UeberUns />
        <Bewertungen />
        <CtaBand />
        <Kontakt />
      </main>
      <Footer />
      {/* Platz, damit die feste Aktionsleiste den Footer nicht überdeckt */}
      <div aria-hidden className="h-20 sm:hidden" />
      <MobileCta />
    </div>
  );
}
