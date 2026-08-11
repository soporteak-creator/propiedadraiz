"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";

export default function FavoriteButton({ propertyId }: { propertyId: string }) {
  const { isFavorite, toggle } = useFavorites();
  const favorito = isFavorite(propertyId);

  return (
    <button
      onClick={() => toggle(propertyId)}
      className="flex items-center gap-2 rounded-md border border-borde px-4 py-2 text-sm text-gris-suave transition hover:border-red-300 hover:text-red-500"
    >
      <Heart
        className="h-4 w-4"
        fill={favorito ? "#e0455f" : "none"}
        color={favorito ? "#e0455f" : "currentColor"}
      />
      {favorito ? "Guardada en favoritos" : "Guardar en favoritos"}
    </button>
  );
}
