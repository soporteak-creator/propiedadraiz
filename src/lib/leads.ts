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
import { db, isFirebaseConfigured } from "./firebase";
import { sendLeadEmail } from "./email";
import type { Lead } from "@/types/lead";

const LEADS_COLLECTION = "leads";

export interface LeadInput {
  propertyId: string;
  propertyTitle: string;
  nombre: string;
  telefono: string;
  email: string;
  mensaje: string;
}

export async function submitLead(input: LeadInput): Promise<void> {
  if (!isFirebaseConfigured) return;

  await addDoc(collection(db, LEADS_COLLECTION), {
    ...input,
    estado: "nuevo",
    notas: "",
    createdAt: Date.now(),
  });

  try {
    await sendLeadEmail(input);
  } catch (err) {
    console.error("No se pudo enviar el correo de la consulta:", err);
  }
}

export function subscribeToLeads(callback: (leads: Lead[]) => void) {
  const q = query(collection(db, LEADS_COLLECTION), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Lead));
  });
}

export async function updateLead(id: string, changes: Partial<Omit<Lead, "id">>): Promise<void> {
  await updateDoc(doc(db, LEADS_COLLECTION, id), changes);
}

export async function deleteLead(id: string): Promise<void> {
  await deleteDoc(doc(db, LEADS_COLLECTION, id));
}
