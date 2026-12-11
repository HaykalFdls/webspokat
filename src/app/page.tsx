import BrandPartners from "@/components/BrandPartners";
import Hero from "@/components/Hero";
import ManufacturingAdvantages from "@/components/ManufacturingAdvantages";
import PortfolioGallery from "@/components/PortfolioGallery";
import ProductionWorkflow from "@/components/ProductionWorkflow";
import WhatsAppOrderForm from "@/components/WhatsAppOrderForm";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ManufacturingAdvantages />
      <PortfolioGallery />
      <BrandPartners />
      <ProductionWorkflow />
      <WhatsAppOrderForm />
    </>
  );
}