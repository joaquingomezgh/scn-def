import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Holidays from "@/components/Holidays";
import Offers from "@/components/Offers";
import ValueProps from "@/components/ValueProps";
import Cuts from "@/components/Cuts";
import Recipes from "@/components/Recipes";
import Asadometro from "@/components/Asadometro";
import About from "@/components/About";
import BranchFinder from "@/components/BranchFinder";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { negocioJsonLd } from "@/data/structuredData";

export default function Home() {
  return (
    <>
      {/* La empresa y sus 11 sucursales, con dirección, coordenadas y horario, para Google */}
      <JsonLd data={negocioJsonLd} />
      <Header />
      <main className="flex-1">
        <Hero />
        <Holidays />
        <Offers />
        <ValueProps />
        <Cuts />
        <Recipes />
        <Asadometro />
        <About />
        <BranchFinder />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
