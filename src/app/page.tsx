import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PropertyCatalog from "@/components/PropertyCatalog";
import LegalSection from "@/components/LegalSection";
import ContactoSection from "@/components/ContactoSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <PropertyCatalog />
        <LegalSection />
        <ContactoSection />
      </main>
      <Footer />
    </>
  );
}
