"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PropertyDetailView from "@/components/PropertyDetailView";
import { propertyIdFromSegment } from "@/lib/slug";

export default function NotFound() {
  const pathname = usePathname();
  const match = pathname.match(/^\/propiedad\/([^/]+)$/);

  if (match) {
    return <PropertyDetailView id={propertyIdFromSegment(match[1])} />;
  }

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-4xl px-4 py-20 text-center sm:px-8">
        <p className="mb-4 text-base text-gris-suave">No encontramos esta página.</p>
        <Link href="/" className="text-verde hover:underline">
          ← Volver a propiedades
        </Link>
      </main>
      <Footer />
    </>
  );
}
