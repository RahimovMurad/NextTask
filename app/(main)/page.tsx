import Link from "next/link";
import { destinations } from "@/lib/data";
import { DestinationCard } from "@/components/DestinationCard";
import { Button } from "@/components/Button";

export default function Home() {
  return <>
    <section className="bg-teal-900 px-5 py-24 text-white"><div className="mx-auto max-w-6xl">
      <p className="mb-4 font-semibold text-amber-300">YOUR NEXT ADVENTURE STARTS HERE</p>
      <h1 className="max-w-3xl text-5xl font-black leading-tight md:text-7xl">Travel farther.<br />Live more.</h1>
      <p className="mt-6 max-w-xl text-lg text-teal-100">Plan meaningful trips to the world's most inspiring places.</p>
      <Link href="/destinations"><Button size="lg" variant="secondary" className="mt-8">Explore destinations</Button></Link>
    </div></section>
    <section className="mx-auto max-w-6xl px-5 py-16"><div className="flex items-end justify-between"><div><p className="font-semibold text-teal-700">POPULAR PICKS</p><h2 className="mt-2 text-3xl font-bold">Find your next escape</h2></div><Link className="text-teal-700" href="/destinations">See all →</Link></div><div className="mt-8 grid gap-6 md:grid-cols-3">{destinations.slice(0, 3).map(x => <DestinationCard key={x.id} item={x} />)}</div></section>
  </>;
}
