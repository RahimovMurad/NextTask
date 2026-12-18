import type { Metadata } from "next";
import "./globals.css";
import { FavoritesProvider } from "@/context/FavoritesContext";

export const metadata: Metadata = { title: "TravelGo", description: "Plan your next unforgettable trip" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><FavoritesProvider>{children}</FavoritesProvider></body></html>;
}
