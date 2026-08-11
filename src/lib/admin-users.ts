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
import { initializeApp, deleteApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
} from "firebase/auth";
import { db, auth, firebaseConfig } from "./firebase";
import type { AdminRole, AdminUser } from "@/types/admin-user";

const ADMINS_COLLECTION = "admins";

async function inviteAdminUser(email: string): Promise<void> {
  const secondaryApp = initializeApp(firebaseConfig, `invite-${Date.now()}`);
  const secondaryAuth = getAuth(secondaryApp);
  try {
    const tempPassword = crypto.randomUUID();
    await createUserWithEmailAndPassword(secondaryAuth, email, tempPassword);
    await signOut(secondaryAuth);
  } catch (err) {
    const code = (err as { code?: string }).code;
    if (code !== "auth/email-already-in-use") throw err;
  } finally {
    await deleteApp(secondaryApp);
  }

  await sendPasswordResetEmail(auth, email);
}

export function subscribeToAdminUsers(callback: (users: AdminUser[]) => void) {
  const q = query(collection(db, ADMINS_COLLECTION), orderBy("createdAt", "asc"));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((d) => ({ email: d.id, ...d.data() }) as AdminUser));
  });
}

export async function getAdminUser(email: string): Promise<AdminUser | null> {
  const snapshot = await getDoc(doc(db, ADMINS_COLLECTION, email));
  if (!snapshot.exists()) return null;
  return { email, ...snapshot.data() } as AdminUser;
}

export async function updateOwnNombre(email: string, nombre: string): Promise<void> {
  await updateDoc(doc(db, ADMINS_COLLECTION, email), { nombre });
}

export async function requestPasswordReset(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email);
}

export async function addAdminUser(
  email: string,
  role: AdminRole,
  nombre: string
): Promise<{ inviteSent: boolean }> {
  await setDoc(doc(db, ADMINS_COLLECTION, email), {
    role,
    nombre,
    createdAt: Date.now(),
  });

  try {
    await inviteAdminUser(email);
    return { inviteSent: true };
  } catch (err) {
    console.error("No se pudo enviar el correo de invitación:", err);
    return { inviteSent: false };
  }
}

export async function updateAdminRole(email: string, role: AdminRole): Promise<void> {
  await updateDoc(doc(db, ADMINS_COLLECTION, email), { role });
}

export async function removeAdminUser(email: string): Promise<void> {
  await deleteDoc(doc(db, ADMINS_COLLECTION, email));
}
