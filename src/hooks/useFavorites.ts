"use client";

import { useCallback, useEffect, useState } from "react";
import { subscribeToFavorites, toggleFavorite } from "@/lib/favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => subscribeToFavorites(setFavorites), []);

  const toggle = useCallback((id: string) => toggleFavorite(id), []);
  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  return { favorites, toggle, isFavorite };
}
