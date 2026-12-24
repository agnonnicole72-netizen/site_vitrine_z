import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  BookOpen,
  Building2,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Accueil : Hero, Pourcentages, Contexte du marché & Réponse appropriée */}
      <section id="accueil" className="scroll-mt-20">
        {/* Contenu Accueil */}
      </section>

      {/* 2. Services financiers & Éducation financière */}
      <section id="about" className="scroll-mt-20">
        {/* Contenu Services */}
      </section>

      {/* 2. Services financiers & Éducation financière */}
      <section id="services" className="scroll-mt-20">
        {/* Contenu Services */}
      </section>

      {/* 3. Formations */}
      <section id="formations" className="scroll-mt-20">
        {/* Contenu Formations */}
      </section>

      {/* 4. Activités réalisées (SENOP, SANOPIF), Notre impact & Perspectives en cours */}
      <section id="impact" className="scroll-mt-20">
        {/* Contenu Réalisations & Impact */}
      </section>

      {/* 5. Partenaires (Ils nous accompagnent) */}
      <section id="partenaires" className="scroll-mt-20">
        {/* Contenu Partenaires */}
      </section>

      {/* 6. À propos (Biographie du gérant) */}
      <section id="apropos" className="scroll-mt-20">
        {/* Contenu À propos */}
      </section>
    </div>
  );
}