import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Property } from "@/types/property";

const PROPERTIES_COLLECTION = "properties";

export type PropertyDraft = Omit<Property, "id" | "createdAt">;

export function subscribeToAllProperties(callback: (properties: Property[]) => void) {
  const q = query(collection(db, PROPERTIES_COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Property));
  });
}

export async function createProperty(draft: PropertyDraft): Promise<void> {
  await addDoc(collection(db, PROPERTIES_COLLECTION), {
    ...draft,
    createdAt: Date.now(),
  });
}

export async function updateProperty(id: string, draft: PropertyDraft): Promise<void> {
  await updateDoc(doc(db, PROPERTIES_COLLECTION, id), { ...draft });
}

export async function deleteProperty(id: string): Promise<void> {
  await deleteDoc(doc(db, PROPERTIES_COLLECTION, id));
}
