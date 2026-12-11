import Hero from "@/components/Hero";
import ManufacturingAdvantages from "@/components/ManufacturingAdvantages";
import OurClients from "@/components/OurClients";
import PortfolioGallery from "@/components/PortfolioGallery";
import ProductionWorkflow from "@/components/ProductionWorkflow";
import WhatsAppOrderForm from "@/components/WhatsAppOrderForm";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ManufacturingAdvantages />
      <PortfolioGallery />
      <OurClients />
      <ProductionWorkflow />
      <WhatsAppOrderForm />
    </>
  );
}