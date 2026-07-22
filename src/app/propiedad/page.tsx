import { Suspense } from "react";
import PropertyDetailView from "@/components/PropertyDetailView";

export default function PropiedadPage() {
  return (
    <Suspense fallback={null}>
      <PropertyDetailView />
    </Suspense>
  );
}
