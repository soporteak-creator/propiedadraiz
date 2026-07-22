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
import type { Client } from "@/types/client";

const CLIENTS_COLLECTION = "clients";

export type ClientDraft = Omit<Client, "id" | "createdAt">;

export function subscribeToClients(callback: (clients: Client[]) => void) {
  const q = query(collection(db, CLIENTS_COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Client));
  });
}

export async function createClient(draft: ClientDraft): Promise<void> {
  await addDoc(collection(db, CLIENTS_COLLECTION), { ...draft, createdAt: Date.now() });
}

export async function updateClient(id: string, changes: Partial<ClientDraft>): Promise<void> {
  await updateDoc(doc(db, CLIENTS_COLLECTION, id), changes);
}

export async function deleteClient(id: string): Promise<void> {
  await deleteDoc(doc(db, CLIENTS_COLLECTION, id));
}
