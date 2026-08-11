"use client";

import { useState } from "react";
import type { Property, PropertyMoneda, PropertyOperation, PropertyType } from "@/types/property";
import type { PropertyDraft } from "@/lib/admin-properties";
import { CHILE_REGIONS } from "@/data/chile-regions";
import { formatPrecio } from "@/lib/format-precio";
import { uploadPropertyPhoto } from "@/lib/storage";

const DEFAULT_DRAFT: PropertyDraft = {
  op: "venta",
  tipo: "casa",
  titulo: "",
  desc: "",
  precioValor: 0,
  precioMoneda: "UF",
  region: "",
  comuna: "",
  direccion: "",
  dorm: "3",
  banos: "2",
  m2: "",
  est: "1",
  dest: false,
  estado: "disponible",
  gastosComunes: "",
  anoConstruccion: "",
  img: "",
  images: [],
  seoTitle: "",
  seoDescription: "",
};

export default function PropertyForm({
  property,
  onSave,
  onCancel,
}: {
  property: Property | null;
  onSave: (draft: PropertyDraft) => Promise<void>;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<PropertyDraft>(property ?? DEFAULT_DRAFT);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);

  function set<K extends keyof PropertyDraft>(key: K, value: PropertyDraft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  const images = draft.images ?? [];
  const comunasDisponibles =
    CHILE_REGIONS.find((r) => r.name === draft.region)?.communes ?? [];

  function setRegion(region: string) {
    setDraft((d) => ({
      ...d,
      region,
      comuna: CHILE_REGIONS.find((r) => r.name === region)?.communes.includes(d.comuna)
        ? d.comuna
        : "",
    }));
  }

  function updateImage(index: number, value: string) {
    const next = [...images];
    next[index] = value;
    set("images", next);
  }

  function removeImage(index: number) {
    set(
      "images",
      images.filter((_, i) => i !== index)
    );
  }

  function addImage() {
    set("images", [...images, ""]);
  }

  async function handleUploadCover(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadingCover(true);
    try {
      const url = await uploadPropertyPhoto(file);
      set("img", url);
    } finally {
      setUploadingCover(false);
    }
  }

  async function handleUploadPhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;
    setUploadingPhotos(true);
    try {
      const urls = await Promise.all(files.map((file) => uploadPropertyPhoto(file)));
      set("images", [...images, ...urls]);
    } finally {
      setUploadingPhotos(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.titulo.trim() || !draft.precioValor || draft.precioValor <= 0) {
      setError("Por favor completa el título y el precio.");
      return;
    }
    setError("");
    setSaving(true);
    await onSave({
      ...draft,
      comuna: draft.comuna.trim() || "—",
      m2: draft.m2.trim() || "—",
      images: images.map((url) => url.trim()).filter(Boolean),
    });
    setSaving(false);
  }

  return (
    <div className="mb-6 rounded-xl border border-borde bg-white p-6">
      <h3 className="mb-4 border-b border-borde pb-3 text-lg text-verde">
        {property ? "Editar propiedad" : "Nueva propiedad"}
      </h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Tipo de operación
          </span>
          <select
            value={draft.op}
            onChange={(e) => set("op", e.target.value as PropertyOperation)}
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          >
            <option value="venta">Venta</option>
            <option value="arriendo">Arriendo</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Tipo de propiedad
          </span>
          <select
            value={draft.tipo}
            onChange={(e) => set("tipo", e.target.value as PropertyType)}
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          >
            <option value="casa">Casa</option>
            <option value="depto">Departamento</option>
            <option value="oficina">Oficina</option>
          </select>
        </label>

        <label className="col-span-full flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Título de la publicación
          </span>
          <input
            value={draft.titulo}
            onChange={(e) => set("titulo", e.target.value)}
            placeholder="Ej: Casa amplia con jardín en Las Condes"
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>

        <label className="col-span-full flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Descripción
          </span>
          <textarea
            value={draft.desc}
            onChange={(e) => set("desc", e.target.value)}
            placeholder="Describe los atributos de la propiedad…"
            className="min-h-[70px] resize-y rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>

        <div className="col-span-full rounded-md border border-dorado/30 bg-dorado/5 p-3.5">
          <div className="mb-3">
            <span className="text-sm font-semibold text-verde">SEO para Google (opcional)</span>
            <p className="text-xs text-gris-suave">
              Si los dejas vacíos, se arman automáticamente con el título, precio y descripción de
              arriba.
            </p>
          </div>
          <label className="mb-3 flex flex-col gap-1">
            <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
              Título para Google
            </span>
            <input
              value={draft.seoTitle}
              onChange={(e) => set("seoTitle", e.target.value)}
              placeholder="Ej: Casa 4D/3B en Las Condes con jardín — UF 8.500"
              className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
            />
            <span className="text-xs text-gris-suave">
              {(draft.seoTitle ?? "").length}/60 caracteres recomendados
            </span>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
              Descripción para Google
            </span>
            <textarea
              value={draft.seoDescription}
              onChange={(e) => set("seoDescription", e.target.value)}
              placeholder="Resumen atractivo de la propiedad para que aparezca en los resultados de búsqueda…"
              className="min-h-[60px] resize-y rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
            />
            <span className="text-xs text-gris-suave">
              {(draft.seoDescription ?? "").length}/155 caracteres recomendados
            </span>
          </label>
        </div>

        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Precio</span>
          <div className="flex gap-2">
            <select
              value={draft.precioMoneda}
              onChange={(e) => set("precioMoneda", e.target.value as PropertyMoneda)}
              className="rounded-md border border-borde px-2 py-2 text-base outline-none focus:border-verde"
            >
              <option value="UF">UF</option>
              <option value="CLP">$ CLP</option>
            </select>
            <input
              type="number"
              min="0"
              value={draft.precioValor || ""}
              onChange={(e) => set("precioValor", Number(e.target.value))}
              placeholder="Ej: 4500"
              className="flex-1 rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
            />
          </div>
          {draft.precioValor > 0 && (
            <span className="text-xs text-gris-suave">
              Se mostrará como: {formatPrecio(draft.precioValor, draft.precioMoneda)}
            </span>
          )}
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Región</span>
          <select
            value={draft.region}
            onChange={(e) => setRegion(e.target.value)}
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          >
            <option value="">Selecciona región</option>
            {CHILE_REGIONS.map((r) => (
              <option key={r.name} value={r.name}>
                {r.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Comuna</span>
          <select
            value={draft.comuna}
            onChange={(e) => set("comuna", e.target.value)}
            disabled={!draft.region}
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde disabled:opacity-50"
          >
            <option value="">
              {draft.region ? "Selecciona comuna" : "Primero elige una región"}
            </option>
            {comunasDisponibles.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="col-span-full flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Dirección (opcional, para el mapa)
          </span>
          <input
            value={draft.direccion}
            onChange={(e) => set("direccion", e.target.value)}
            placeholder="Ej: Av. Providencia 2360, Providencia"
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Dormitorios
          </span>
          <select
            value={draft.dorm}
            onChange={(e) => set("dorm", e.target.value)}
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          >
            {["1", "2", "3", "4", "5+"].map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Baños</span>
          <select
            value={draft.banos}
            onChange={(e) => set("banos", e.target.value)}
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          >
            {["1", "2", "3", "4+"].map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Superficie útil (m²)
          </span>
          <input
            type="number"
            value={draft.m2}
            onChange={(e) => set("m2", e.target.value)}
            placeholder="Ej: 95"
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Estacionamientos
          </span>
          <select
            value={draft.est}
            onChange={(e) => set("est", e.target.value)}
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          >
            {["0", "1", "2", "3+"].map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Año de construcción (opcional)
          </span>
          <input
            value={draft.anoConstruccion}
            onChange={(e) => set("anoConstruccion", e.target.value)}
            placeholder="Ej: 2018"
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Gastos comunes (opcional)
          </span>
          <input
            value={draft.gastosComunes}
            onChange={(e) => set("gastosComunes", e.target.value)}
            placeholder="Ej: $60.000"
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>

        <label className="col-span-full flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Foto principal (portada)
          </span>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              value={draft.img}
              onChange={(e) => set("img", e.target.value)}
              placeholder="https://... o sube una foto"
              className="flex-1 rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
            />
            <label className="cursor-pointer rounded-md border border-borde px-3 py-2 text-sm text-gris-suave transition hover:bg-crema hover:text-verde">
              {uploadingCover ? "Subiendo…" : "📁 Subir foto"}
              <input
                type="file"
                accept="image/*"
                onChange={handleUploadCover}
                disabled={uploadingCover}
                className="hidden"
              />
            </label>
          </div>
          {draft.img && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={draft.img}
              alt=""
              className="mt-1 h-24 w-24 rounded-md border border-borde object-cover"
            />
          )}
        </label>

        <div className="col-span-full flex flex-col gap-2">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Fotos adicionales (opcional)
          </span>
          {images.map((url, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                value={url}
                onChange={(e) => updateImage(i, e.target.value)}
                placeholder="https://..."
                className="flex-1 rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
              />
              {url && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={url} alt="" className="h-10 w-10 rounded-md border border-borde object-cover" />
              )}
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="rounded-md border border-borde px-3 text-gris-suave transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
              >
                ✕
              </button>
            </div>
          ))}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={addImage}
              className="self-start rounded-md border border-borde px-3 py-1.5 text-sm text-gris-suave transition hover:bg-crema hover:text-verde"
            >
              + Agregar por URL
            </button>
            <label className="cursor-pointer self-start rounded-md border border-borde px-3 py-1.5 text-sm text-gris-suave transition hover:bg-crema hover:text-verde">
              {uploadingPhotos ? "Subiendo…" : "📁 Subir fotos"}
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleUploadPhotos}
                disabled={uploadingPhotos}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <label className="col-span-full flex cursor-pointer items-center gap-2 text-base">
          <input
            type="checkbox"
            checked={draft.dest}
            onChange={(e) => set("dest", e.target.checked)}
          />
          Marcar como <strong>Destacada</strong>
        </label>

        {error && <p className="col-span-full text-sm text-red-600">{error}</p>}

        <div className="col-span-full mt-2 flex gap-2.5">
          <button
            type="submit"
            disabled={saving || uploadingCover || uploadingPhotos}
            className="rounded-md bg-verde px-5 py-2 text-base font-semibold text-white transition hover:bg-verde-med disabled:opacity-60"
          >
            {saving ? "Guardando…" : "Guardar propiedad"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-borde px-4 py-2 text-base text-gris-suave transition hover:bg-crema"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
