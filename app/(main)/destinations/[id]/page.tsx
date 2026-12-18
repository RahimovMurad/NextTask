import { notFound } from "next/navigation";
import { destinations } from "@/lib/data";
import { Rating } from "@/components/Rating";
import { Button } from "@/components/Button";

export default async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = destinations.find(x => x.id === id);
  if (!item) notFound();
  return <section className="mx-auto max-w-6xl px-5 py-12"><img src={item.image} alt={item.city} className="h-[380px] w-full rounded-card object-cover" /><div className="grid gap-10 py-10 md:grid-cols-[1fr_320px]"><div><p className="font-semibold text-teal-700">{item.country}</p><h1 className="mt-2 text-5xl font-black">{item.city}</h1><div className="mt-4 flex gap-5"><Rating value={item.rating} /><span>{item.days} days</span></div><p className="mt-8 text-lg leading-8 text-slate-600">{item.description}</p><h2 className="mt-10 text-2xl font-bold">Your itinerary</h2><ol className="mt-4 space-y-3 text-slate-600"><li>Day 1: Arrival and welcome dinner</li><li>Day 2–4: Guided city highlights</li><li>Day 5: Free time and cultural discovery</li><li>Final day: Farewell and departure</li></ol></div><aside className="h-fit rounded-card bg-white p-6 shadow-sm"><p className="text-slate-500">Starting from</p><p className="mt-2 text-4xl font-black">${item.price}</p><form className="mt-6 space-y-3"><input required placeholder="Your name" className="w-full rounded-xl border p-3" /><input required type="email" placeholder="Email address" className="w-full rounded-xl border p-3" /><Button className="w-full">Book now</Button></form></aside></div></section>;
}
