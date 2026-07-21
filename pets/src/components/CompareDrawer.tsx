import React from "react";
import { X, Scale, Sparkles, Trash2, ArrowRight } from "lucide-react";
import type { Pet } from "@/data/pets";

interface CompareDrawerProps {
  comparedPets: Pet[];
  onRemoveCompare: (pet: Pet) => void;
  onClearCompare: () => void;
  onClose: () => void;
  onSelectPet: (pet: Pet) => void;
}

export function CompareDrawer({
  comparedPets,
  onRemoveCompare,
  onClearCompare,
  onClose,
  onSelectPet,
}: CompareDrawerProps) {
  if (comparedPets.length === 0) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-4 bg-black/50 backdrop-blur-md animate-fade-in-up">
      <div className="mx-auto max-w-5xl rounded-3xl bg-card border border-border p-5 shadow-2xl space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-primary" />
            <h3 className="text-sm font-bold text-foreground">
              Compare Companions ({comparedPets.length}/3)
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClearCompare}
              className="text-xs text-muted-foreground hover:text-destructive transition flex items-center gap-1"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Side-by-side comparison table */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 overflow-x-auto">
          {comparedPets.map((pet) => (
            <div
              key={pet.slug}
              className="relative flex flex-col justify-between rounded-2xl bg-muted/40 p-3.5 border border-border/60"
            >
              <button
                type="button"
                onClick={() => onRemoveCompare(pet)}
                className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-background/80 text-muted-foreground hover:text-destructive hover:bg-background transition"
              >
                <X className="h-3.5 w-3.5" />
              </button>

              <div className="flex items-center gap-3">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="h-12 w-12 rounded-xl object-cover"
                />
                <div>
                  <h4 className="text-sm font-bold text-foreground truncate">{pet.name}</h4>
                  <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 block truncate">
                    {pet.breed}
                  </span>
                </div>
              </div>

              <div className="mt-3 space-y-1 text-xs">
                <div className="flex justify-between text-muted-foreground">
                  <span>USP:</span>
                  <span className="font-semibold text-foreground text-right truncate max-w-[150px]">{pet.usp}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Age:</span>
                  <span className="font-semibold text-foreground">{pet.age}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Weight:</span>
                  <span className="font-semibold text-foreground">{pet.weight}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Distance:</span>
                  <span className="font-semibold text-foreground">{pet.distance}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPet(pet)}
                className="mt-3 w-full rounded-xl bg-primary/10 hover:bg-primary/20 text-primary font-bold text-xs py-1.5 transition flex items-center justify-center gap-1"
              >
                Full Story <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
