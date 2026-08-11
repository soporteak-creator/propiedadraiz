import type { Metadata } from "next";
import { collection, getDocs } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { sampleProperties } from "@/data/sample-properties";
import { getPropertyById } from "@/lib/properties";
import { formatPropertyPrecio } from "@/lib/format-precio";
import { propertyIdFromSegment, propertyUrlSegment } from "@/lib/slug";
import { SITE_URL } from "@/lib/site";
import PropertyDetailView from "@/components/PropertyDetailView";

export async function generateStaticParams() {
  if (!isFirebaseConfigured) {
    return sampleProperties.map((p) => ({ id: propertyUrlSegment(p) }));
  }
  const snapshot = await getDocs(collection(db, "properties"));
  return snapshot.docs.map((d) => ({
    id: propertyUrlSegment({ id: d.id, titulo: d.data().titulo }),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id: segment } = await params;
  const id = propertyIdFromSegment(segment);
  const property = await getPropertyById(id);

  if (!property) {
    return { title: "Propiedad no encontrada — Propiedad Raíz" };
  }

  const title =
    property.seoTitle?.trim() ||
    `${property.titulo} — ${formatPropertyPrecio(property)} | Propiedad Raíz`;
  const description =
    property.seoDescription?.trim() ||
    `${property.comuna} · ${property.dorm} dorm · ${property.m2} m². ${property.desc}`.slice(
      0,
      160
    );

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/propiedad/${propertyUrlSegment(property)}`,
    },
    openGraph: {
      title,
      description,
      images: property.img ? [{ url: property.img }] : undefined,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: property.img ? [property.img] : undefined,
    },
  };
}

export default async function PropiedadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: segment } = await params;
  const id = propertyIdFromSegment(segment);
  return <PropertyDetailView id={id} />;
}
