import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import type { AdminRole, AdminUser } from "@/types/admin-user";

const ADMINS_COLLECTION = "admins";

export function subscribeToAdminUsers(callback: (users: AdminUser[]) => void) {
  const q = query(collection(db, ADMINS_COLLECTION), orderBy("createdAt", "asc"));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((d) => ({ email: d.id, ...d.data() }) as AdminUser));
  });
}

export async function getAdminRole(email: string): Promise<AdminRole | null> {
  const snapshot = await getDoc(doc(db, ADMINS_COLLECTION, email));
  if (!snapshot.exists()) return null;
  return (snapshot.data().role as AdminRole) ?? null;
}

export async function addAdminUser(email: string, role: AdminRole, nombre: string): Promise<void> {
  await setDoc(doc(db, ADMINS_COLLECTION, email), {
    role,
    nombre,
    createdAt: Date.now(),
  });
}

export async function updateAdminRole(email: string, role: AdminRole): Promise<void> {
  await updateDoc(doc(db, ADMINS_COLLECTION, email), { role });
}

export async function removeAdminUser(email: string): Promise<void> {
  await deleteDoc(doc(db, ADMINS_COLLECTION, email));
}
