"use client";
import { useMemo, useState } from "react";
import { destinations } from "@/lib/data";
import { DestinationCard } from "@/components/DestinationCard";

export default function Destinations() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const filtered = useMemo(() => destinations.filter(x => `${x.city} ${x.country}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => sort === "price" ? a.price - b.price : sort === "rating" ? b.rating - a.rating : 0), [query, sort]);
  return <section className="mx-auto max-w-6xl px-5 py-16"><p className="font-semibold text-teal-700">EXPLORE THE WORLD</p><h1 className="mt-2 text-4xl font-black">Destinations</h1><div className="mt-8 flex flex-col gap-3 md:flex-row"><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search city or country..." className="rounded-full border border-slate-300 bg-white px-5 py-3 outline-none focus:border-teal-700 md:flex-1" /><select value={sort} onChange={e => setSort(e.target.value)} className="rounded-full border border-slate-300 bg-white px-5 py-3"><option value="featured">Featured</option><option value="price">Lowest price</option><option value="rating">Highest rating</option></select></div><p className="mt-6 text-slate-500">{filtered.length} destinations found</p><div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(x => <DestinationCard key={x.id} item={x} />)}</div></section>;
}
