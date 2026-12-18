"use client";
import { createContext, useContext, useState } from "react";
const FavoritesContext = createContext<{ favorites: string[]; toggleFavorite: (id: string) => void }>({ favorites: [], toggleFavorite: () => {} });
export function FavoritesProvider({ children }: { children: React.ReactNode }) { const [favorites, setFavorites] = useState<string[]>([]); const toggleFavorite = (id: string) => setFavorites(items => items.includes(id) ? items.filter(item => item !== id) : [...items, id]); return <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>{children}</FavoritesContext.Provider>; }
export const useFavorites = () => useContext(FavoritesContext);
