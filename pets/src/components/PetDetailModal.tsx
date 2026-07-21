import React from "react";
import { X, Heart, Sparkles, MapPin, Phone, Star, ShieldCheck, Scale } from "lucide-react";
import type { Pet } from "@/data/pets";

interface PetDetailModalProps {
  pet: Pet | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (pet: Pet) => void;
  isCompared: boolean;
  onToggleCompare: (pet: Pet) => void;
  onStartAdopt: (pet: Pet) => void;
}

export function PetDetailModal({
  pet,
  onClose,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  onStartAdopt,
}: PetDetailModalProps) {
  if (!pet) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-card border border-border shadow-2xl transition-all">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/70 backdrop-blur-md transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Hero Image Header */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
          <img
            src={pet.image}
            alt={pet.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Overlaid Header Content */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
            <div>
              <div className="flex items-center gap-2">
                {pet.isLegendary && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5" /> Mythical Sanctuary
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5" /> {pet.distance}
                </span>
              </div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black">{pet.name}</h2>
              <p className="mt-1 text-sm font-medium text-emerald-200">
                ✦ {pet.usp}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleCompare(pet)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  isCompared
                    ? "bg-emerald-600 text-white"
                    : "bg-white/20 text-white hover:bg-white/30 backdrop-blur-md"
                }`}
              >
                <Scale className="h-4 w-4" />
                {isCompared ? "Compared" : "Compare"}
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(pet)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  isFavorite
                    ? "bg-rose-500 text-white"
                    : "bg-white/20 text-white hover:bg-white/30 backdrop-blur-md"
                }`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? "fill-white" : ""}`} />
                {isFavorite ? "Saved" : "Save"}
              </button>
            </div>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Key Stats Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-secondary/60 p-3 text-center border border-border/50">
              <span className="block text-[11px] font-semibold text-muted-foreground uppercase">Gender</span>
              <span className="block text-sm font-bold text-foreground mt-0.5">{pet.gender}</span>
            </div>
            <div className="rounded-2xl bg-secondary/60 p-3 text-center border border-border/50">
              <span className="block text-[11px] font-semibold text-muted-foreground uppercase">Age</span>
              <span className="block text-sm font-bold text-foreground mt-0.5">{pet.age}</span>
            </div>
            <div className="rounded-2xl bg-secondary/60 p-3 text-center border border-border/50">
              <span className="block text-[11px] font-semibold text-muted-foreground uppercase">Weight</span>
              <span className="block text-sm font-bold text-foreground mt-0.5">{pet.weight}</span>
            </div>
            <div className="rounded-2xl bg-secondary/60 p-3 text-center border border-border/50">
              <span className="block text-[11px] font-semibold text-muted-foreground uppercase">Breed / Species</span>
              <span className="block text-sm font-bold text-foreground truncate mt-0.5">{pet.breed}</span>
            </div>
          </div>

          {/* Heartwarming Story */}
          <div>
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <span>Heartwarming Story</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </h3>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-muted-foreground bg-muted/30 p-4 rounded-2xl border border-border/40">
              {pet.story}
            </p>
          </div>

          {/* Unique Selling Point Highlight */}
          <div className="rounded-2xl bg-emerald-950/5 dark:bg-emerald-950/30 p-4 border border-emerald-500/20">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              <Sparkles className="h-4 w-4 text-emerald-500" /> Unique Selling Point
            </div>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {pet.usp}
            </p>
          </div>

          {/* Tags */}
          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Personality & Traits</h4>
            <div className="flex flex-wrap gap-2">
              {pet.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-emerald-100 dark:bg-emerald-950/60 px-3 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-200 border border-emerald-200/50"
                >
                  ✦ {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Caretaker Info Card */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-card border border-border p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <img
                src={pet.caretaker.avatar}
                alt={pet.caretaker.name}
                className="h-11 w-11 rounded-full object-cover border-2 border-emerald-500/30"
              />
              <div>
                <h4 className="text-sm font-bold text-foreground">{pet.caretaker.name}</h4>
                <p className="text-xs text-muted-foreground">{pet.caretaker.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`tel:${pet.caretaker.phone}`}
                className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-muted transition"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-600" />
                Call Caretaker
              </a>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartAdopt(pet);
                }}
                className="flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground hover:opacity-90 shadow-md transition"
              >
                <ShieldCheck className="h-4 w-4" />
                Adopt {pet.name} Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
