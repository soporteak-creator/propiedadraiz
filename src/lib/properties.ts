import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import { sampleProperties } from "@/data/sample-properties";
import type { Property, PropertyOperation, PropertyType } from "@/types/property";

const PROPERTIES_COLLECTION = "properties";

export interface PropertyFilters {
  op?: PropertyOperation;
  tipo?: PropertyType;
  comuna?: string;
}

function matchesFilters(property: Property, filters: PropertyFilters): boolean {
  if (filters.op && property.op !== filters.op) return false;
  if (filters.tipo && property.tipo !== filters.tipo) return false;
  if (filters.comuna && property.comuna !== filters.comuna) return false;
  return true;
}

export async function getProperties(filters: PropertyFilters = {}): Promise<Property[]> {
  if (!isFirebaseConfigured) {
    return sampleProperties.filter((p) => p.estado === "disponible" && matchesFilters(p, filters));
  }

  const constraints = [where("estado", "==", "disponible")];
  if (filters.op) constraints.push(where("op", "==", filters.op));
  if (filters.tipo) constraints.push(where("tipo", "==", filters.tipo));
  if (filters.comuna) constraints.push(where("comuna", "==", filters.comuna));

  const q = query(
    collection(db, PROPERTIES_COLLECTION),
    ...constraints,
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Property);
}

export async function getFeaturedProperties(): Promise<Property[]> {
  if (!isFirebaseConfigured) {
    return sampleProperties.filter((p) => p.dest && p.estado === "disponible");
  }

  const q = query(
    collection(db, PROPERTIES_COLLECTION),
    where("dest", "==", true),
    where("estado", "==", "disponible"),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Property);
}

export async function getSimilarProperties(property: Property, limit = 3): Promise<Property[]> {
  const all = await getProperties();
  return all
    .filter((p) => p.id !== property.id)
    .map((p) => ({
      p,
      score:
        (p.tipo === property.tipo ? 1 : 0) +
        (p.comuna === property.comuna ? 1 : 0) +
        (p.op === property.op ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ p }) => p);
}

export async function getPropertyById(id: string): Promise<Property | null> {
  if (!isFirebaseConfigured) {
    return sampleProperties.find((p) => p.id === id) ?? null;
  }

  const ref = doc(db, PROPERTIES_COLLECTION, id);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() } as Property;
}
