"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminPanel from "@/components/admin/AdminPanel";
import LeadsPanel from "@/components/admin/LeadsPanel";
import ClientsPanel from "@/components/admin/ClientsPanel";
import UsersPanel from "@/components/admin/UsersPanel";
import ProfilePanel from "@/components/admin/ProfilePanel";
import { auth, isFirebaseConfigured } from "@/lib/firebase";
import {
  createProperty,
  deleteProperty,
  subscribeToAllProperties,
  updateProperty,
  type PropertyDraft,
} from "@/lib/admin-properties";
import { subscribeToLeads, updateLead, deleteLead } from "@/lib/leads";
import {
  createClient,
  deleteClient,
  subscribeToClients,
  updateClient,
  type ClientDraft,
} from "@/lib/clients";
import {
  addAdminUser,
  getAdminUser,
  removeAdminUser,
  requestPasswordReset,
  subscribeToAdminUsers,
  updateAdminRole,
  updateOwnNombre,
} from "@/lib/admin-users";
import { sampleProperties } from "@/data/sample-properties";
import { sampleLeads } from "@/data/sample-leads";
import { sampleClients } from "@/data/sample-clients";
import { sampleAdminUsers } from "@/data/sample-admin-users";
import type { Property, PropertyEstado } from "@/types/property";
import type { Lead } from "@/types/lead";
import type { Client } from "@/types/client";
import type { AdminRole, AdminUser } from "@/types/admin-user";

type Tab = "propiedades" | "leads" | "clientes" | "usuarios" | "perfil";

const ROLE_LABEL: Record<AdminRole, string> = {
  admin: "Administrador",
  agente: "Agente",
};

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState(!isFirebaseConfigured);
  const [role, setRole] = useState<AdminRole | null>(isFirebaseConfigured ? null : "admin");
  const [currentAdminUser, setCurrentAdminUser] = useState<AdminUser | null>(
    isFirebaseConfigured ? null : sampleAdminUsers[0]
  );
  const [roleCheckedFor, setRoleCheckedFor] = useState<string | null>(
    isFirebaseConfigured ? null : "demo"
  );
  const roleChecked = roleCheckedFor === (user?.email ?? "demo");
  const [tab, setTab] = useState<Tab>("propiedades");
  const [properties, setProperties] = useState<Property[]>(sampleProperties);
  const [leads, setLeads] = useState<Lead[]>(sampleLeads);
  const [clients, setClients] = useState<Client[]>(sampleClients);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(sampleAdminUsers);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthChecked(true);
    });
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !user?.email) return;
    getAdminUser(user.email)
      .then((adminUser) => {
        setRole(adminUser?.role ?? null);
        setCurrentAdminUser(adminUser);
        setRoleCheckedFor(user.email!);
      })
      .catch((err) => {
        console.error("No se pudo verificar el rol del usuario:", err);
        setRole(null);
        setCurrentAdminUser(null);
        setRoleCheckedFor(user.email!);
      });
  }, [user]);

  useEffect(() => {
    if (!isFirebaseConfigured || !user || !role) return;
    const unsubProperties = subscribeToAllProperties(setProperties);
    const unsubLeads = subscribeToLeads(setLeads);
    const unsubs = [unsubProperties, unsubLeads];
    if (role === "admin") {
      unsubs.push(subscribeToClients(setClients));
      unsubs.push(subscribeToAdminUsers(setAdminUsers));
    }
    return () => unsubs.forEach((u) => u());
  }, [user, role]);

  async function handleSaveProperty(id: string | null, draft: PropertyDraft) {
    if (!isFirebaseConfigured) {
      setProperties((prev) =>
        id
          ? prev.map((p) => (p.id === id ? { ...p, ...draft } : p))
          : [{ ...draft, id: String(Date.now()), createdAt: Date.now() }, ...prev]
      );
      return;
    }
    if (id) {
      await updateProperty(id, draft);
    } else {
      await createProperty(draft);
    }
  }

  async function handleDeleteProperty(id: string) {
    if (!isFirebaseConfigured) {
      setProperties((prev) => prev.filter((p) => p.id !== id));
      return;
    }
    await deleteProperty(id);
  }

  async function handleUpdateEstado(property: Property, estado: PropertyEstado) {
    await handleSaveProperty(property.id, { ...property, estado });
  }

  async function handleUpdateLead(id: string, changes: Partial<Omit<Lead, "id">>) {
    if (!isFirebaseConfigured) {
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...changes } : l)));
      return;
    }
    await updateLead(id, changes);
  }

  async function handleDeleteLead(id: string) {
    if (!isFirebaseConfigured) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
      return;
    }
    await deleteLead(id);
  }

  async function handleSaveClient(id: string | null, draft: ClientDraft) {
    if (!isFirebaseConfigured) {
      setClients((prev) =>
        id
          ? prev.map((c) => (c.id === id ? { ...c, ...draft } : c))
          : [{ ...draft, id: String(Date.now()), createdAt: Date.now() }, ...prev]
      );
      return;
    }
    if (id) {
      await updateClient(id, draft);
    } else {
      await createClient(draft);
    }
  }

  async function handleDeleteClient(id: string) {
    if (!isFirebaseConfigured) {
      setClients((prev) => prev.filter((c) => c.id !== id));
      return;
    }
    await deleteClient(id);
  }

  async function handleConvertToClient(lead: Lead) {
    await handleSaveClient(null, {
      nombre: lead.nombre,
      telefono: lead.telefono,
      email: lead.email,
      notas: lead.notas || lead.mensaje,
      leadId: lead.id,
    });
    await handleUpdateLead(lead.id, { estado: "cerrado" });
    setTab("clientes");
  }

  async function handleAddAdminUser(email: string, newRole: AdminRole, nombre: string) {
    if (!isFirebaseConfigured) {
      setAdminUsers((prev) => [...prev, { email, role: newRole, nombre, createdAt: Date.now() }]);
      return { inviteSent: true };
    }
    return addAdminUser(email, newRole, nombre);
  }

  async function handleUpdateAdminRole(email: string, newRole: AdminRole) {
    if (!isFirebaseConfigured) {
      setAdminUsers((prev) => prev.map((u) => (u.email === email ? { ...u, role: newRole } : u)));
      return;
    }
    await updateAdminRole(email, newRole);
  }

  async function handleRemoveAdminUser(email: string) {
    if (!isFirebaseConfigured) {
      setAdminUsers((prev) => prev.filter((u) => u.email !== email));
      return;
    }
    await removeAdminUser(email);
  }

  async function handleUpdateOwnNombre(nombre: string) {
    if (!currentAdminUser) return;
    if (!isFirebaseConfigured) {
      setCurrentAdminUser({ ...currentAdminUser, nombre });
      return;
    }
    await updateOwnNombre(currentAdminUser.email, nombre);
    setCurrentAdminUser({ ...currentAdminUser, nombre });
  }

  async function handleRequestOwnPasswordReset() {
    if (!currentAdminUser || !isFirebaseConfigured) return;
    await requestPasswordReset(currentAdminUser.email);
  }

  if (!authChecked || (user && !roleChecked)) return null;

  const showLogin = isFirebaseConfigured && !user;
  const showDenied = isFirebaseConfigured && !!user && roleChecked && !role;

  const TABS: { value: Tab; label: string }[] = [
    { value: "propiedades", label: "Propiedades" },
    { value: "leads", label: "Leads" },
    ...(role === "admin"
      ? ([
          { value: "clientes", label: "Clientes" },
          { value: "usuarios", label: "Usuarios" },
        ] as { value: Tab; label: string }[])
      : []),
    { value: "perfil", label: "Perfil" },
  ];

  return (
    <>
      <Header />
      <main className="min-h-[60vh] bg-crema">
        {showLogin ? (
          <AdminLogin />
        ) : showDenied ? (
          <div className="mx-auto max-w-md px-4 py-20 text-center">
            <h2 className="mb-2 text-xl text-verde">Sin acceso</h2>
            <p className="mb-6 text-base text-gris-suave">
              Tu cuenta ({user?.email}) no está autorizada para entrar al panel. Pide a un
              administrador que te agregue.
            </p>
            <button
              onClick={() => signOut(auth)}
              className="rounded-md bg-verde px-4 py-2 text-base font-semibold text-white transition hover:bg-verde-med"
            >
              Cerrar sesión
            </button>
          </div>
        ) : (
          <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
            {!isFirebaseConfigured && (
              <div className="mb-4 rounded-md border border-dorado/40 bg-dorado/10 px-4 py-2.5 text-sm text-verde">
                Modo demo: Firebase no está configurado, así que estos cambios no se guardan de
                forma permanente.
              </div>
            )}

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl text-verde">Panel de Administración</h2>
                {currentAdminUser && (
                  <p className="mt-1 text-sm text-gris-suave">
                    ¡Hola, {currentAdminUser.nombre || currentAdminUser.email}!{" "}
                    {role && (
                      <span className="rounded-full bg-verde-claro/15 px-2 py-0.5 text-[12px] font-semibold text-verde">
                        {ROLE_LABEL[role]}
                      </span>
                    )}
                  </p>
                )}
              </div>
              {isFirebaseConfigured && (
                <button
                  onClick={() => signOut(auth)}
                  className="rounded-md bg-verde px-4 py-2 text-base font-semibold text-white transition hover:bg-verde-med"
                >
                  Cerrar sesión
                </button>
              )}
            </div>

            <div className="mb-6 flex gap-1 border-b border-borde">
              {TABS.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTab(t.value)}
                  className={`-mb-px rounded-t-md border border-b-0 px-4 py-2 text-base transition ${
                    tab === t.value
                      ? "border-borde bg-white text-verde"
                      : "border-transparent text-gris-suave hover:text-verde"
                  }`}
                >
                  {t.label}
                  {t.value === "leads" &&
                    leads.filter((l) => l.estado === "nuevo").length > 0 && (
                      <span className="ml-1.5 rounded-full bg-dorado px-1.5 py-0.5 text-[12px] font-semibold text-white">
                        {leads.filter((l) => l.estado === "nuevo").length}
                      </span>
                    )}
                </button>
              ))}
            </div>

            {tab === "propiedades" && (
              <AdminPanel
                properties={properties}
                onSave={handleSaveProperty}
                onDelete={handleDeleteProperty}
                onUpdateEstado={handleUpdateEstado}
              />
            )}
            {tab === "leads" && (
              <LeadsPanel
                leads={leads}
                onUpdate={handleUpdateLead}
                onDelete={handleDeleteLead}
                onConvert={handleConvertToClient}
              />
            )}
            {tab === "clientes" && role === "admin" && (
              <ClientsPanel
                clients={clients}
                onSave={handleSaveClient}
                onDelete={handleDeleteClient}
              />
            )}
            {tab === "usuarios" && role === "admin" && (
              <UsersPanel
                users={adminUsers}
                currentEmail={user?.email ?? ""}
                onAdd={handleAddAdminUser}
                onUpdateRole={handleUpdateAdminRole}
                onRemove={handleRemoveAdminUser}
              />
            )}
            {tab === "perfil" && currentAdminUser && (
              <ProfilePanel
                currentUser={currentAdminUser}
                onUpdateNombre={handleUpdateOwnNombre}
                onRequestPasswordReset={handleRequestOwnPasswordReset}
              />
            )}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
