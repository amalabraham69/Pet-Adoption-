import { PetCard } from "./PetCard";
import type { Pet, Tier } from "@/data/pets";

const tierAccent: Record<Tier, string> = {
  S: "bg-gradient-to-br from-amber-400 to-rose-500 text-white",
  A: "bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white",
  B: "bg-gradient-to-br from-sky-400 to-blue-600 text-white",
  C: "bg-gradient-to-br from-emerald-400 to-teal-600 text-white",
  D: "bg-gradient-to-br from-slate-400 to-slate-600 text-white",
};

export function TierSection({
  tierKey,
  label,
  caption,
  pets,
}: {
  tierKey: Tier;
  label: string;
  caption: string;
  pets: Pet[];
}) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg text-lg font-black shadow-md ${tierAccent[tierKey]}`}
        >
          {tierKey}
        </div>
        <div>
          <h2 className="text-lg font-semibold leading-none text-foreground">{label}</h2>
          <p className="mt-1 text-xs text-muted-foreground">{caption}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {pets.map((pet) => (
          <PetCard key={pet.slug} pet={pet} />
        ))}
      </div>
    </section>
  );
}
