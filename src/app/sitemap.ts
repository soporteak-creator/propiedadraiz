import type { MetadataRoute } from "next";
import { collection, getDocs } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { sampleProperties } from "@/data/sample-properties";
import { SITE_URL } from "@/lib/site";
import { propertyUrlSegment } from "@/lib/slug";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = isFirebaseConfigured
    ? (await getDocs(collection(db, "properties"))).docs.map((d) => ({
        id: d.id,
        titulo: d.data().titulo as string,
      }))
    : sampleProperties.map((p) => ({ id: p.id, titulo: p.titulo }));

  return [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    ...properties.map((p) => ({
      url: `${SITE_URL}/propiedad/${propertyUrlSegment(p)}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
