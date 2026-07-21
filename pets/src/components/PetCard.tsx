import React from "react";
import { Download, Star, Heart, Scale, Sparkles, MapPin } from "lucide-react";
import type { Pet } from "@/data/pets";

interface PetCardProps {
  pet: Pet;
  isFavorite?: boolean;
  onToggleFavorite?: (pet: Pet) => void;
  isCompared?: boolean;
  onToggleCompare?: (pet: Pet) => void;
  onSelectPet?: (pet: Pet) => void;
}

export function PetCard({
  pet,
  isFavorite = false,
  onToggleFavorite,
  isCompared = false,
  onToggleCompare,
  onSelectPet,
}: PetCardProps) {
  return (
    <div
      onClick={() => onSelectPet?.(pet)}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer ${
        pet.isLegendary
          ? "border-emerald-500/40 bg-gradient-to-b from-card to-emerald-950/5 legendary-card-glow"
          : "border-border hover:border-emerald-600/40"
      }`}
    >
      {/* Pet Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        <img
          src={pet.image}
          alt={pet.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Top Badges Overlay */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 z-10">
          {pet.isLegendary ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-900/90 px-3 py-1 text-xs font-bold tracking-wide text-emerald-200 backdrop-blur-md shadow-md border border-emerald-400/30">
              <Sparkles className="h-3.5 w-3.5 text-emerald-300 animate-pulse" />
              Mythical Tier
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-emerald-900 backdrop-blur-md shadow-sm">
              <MapPin className="h-3 w-3 text-emerald-600" />
              {pet.distance}
            </span>
          )}

          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            {/* Compare Button */}
            <button
              type="button"
              onClick={() => onToggleCompare?.(pet)}
              title={isCompared ? "Remove from Compare" : "Compare Pet"}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-all backdrop-blur-md ${
                isCompared
                  ? "bg-emerald-600 text-white shadow-md"
                  : "bg-white/80 text-muted-foreground hover:bg-white hover:text-foreground"
              }`}
            >
              <Scale className="h-4 w-4" />
            </button>

            {/* Favorite Heart Button */}
            <button
              type="button"
              onClick={() => onToggleFavorite?.(pet)}
              title={isFavorite ? "Remove from Favorites" : "Save to Favorites"}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-all backdrop-blur-md ${
                isFavorite
                  ? "bg-rose-500 text-white shadow-md scale-110"
                  : "bg-white/80 text-muted-foreground hover:bg-white hover:text-rose-500"
              }`}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? "fill-white" : ""}`} />
            </button>
          </div>
        </div>

        {/* Quick Save Image Option */}
        <a
          href={pet.image}
          download={`${pet.slug}.jpg`}
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 hover:bg-black/80 group-hover:opacity-100"
        >
          <Download className="h-3 w-3" />
          Save Photo
        </a>
      </div>

      {/* Pet Card Info Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 gap-3">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-lg font-bold text-foreground group-hover:text-primary transition-colors">
              {pet.name}
            </h3>
            <div className="flex items-center gap-1 text-xs font-semibold text-amber-600 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-full border border-amber-200/50">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>{pet.rating}</span>
            </div>
          </div>

          <p className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 truncate">
            ✦ {pet.usp}
          </p>

          <p className="mt-2 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {pet.story}
          </p>
        </div>

        {/* Tags & Quick Info */}
        <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            <span className="inline-block rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
              {pet.age}
            </span>
            <span className="inline-block rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
              {pet.gender}
            </span>
          </div>

          <span className="text-xs font-bold text-primary group-hover:underline">
            View Story →
          </span>
        </div>
      </div>
    </div>
  );
}
