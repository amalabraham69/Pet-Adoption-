import React from "react";

export function PetCard({
  pet,
  isFavorite = false,
  onToggleFavorite,
  isCompared = false,
  onToggleCompare,
  onSelectPet,
}) {
  const isMythic = pet.isLegendary || pet.tier === "S";

  return (
    <div
      onClick={() => onSelectPet?.(pet)}
      className="group relative flex flex-col justify-between h-[380px] w-full bg-white dark:bg-stone-900 rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer border-0"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#FEF9C3] dark:bg-stone-800 flex items-center justify-center">
        <img
          src={pet.image}
          alt={pet.name}
          loading="lazy"
          className="h-full w-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
        />

        {/* Tier Badge */}
        <div className="absolute top-3 left-3 z-20">
          <span
            className={`bubbly-badge px-3 py-1 text-[10px] font-display font-extrabold shadow-xs ${
              isMythic
                ? "bg-[#F59E0B] text-white"
                : "bg-white/90 dark:bg-stone-900/90 text-stone-800 dark:text-white"
            }`}
          >
            <i className={`fa-solid ${isMythic ? "fa-wand-magic-sparkles" : "fa-shield"} mr-1 text-[9px]`}></i>
            {isMythic ? `${pet.tier} MYTHIC` : `TIER ${pet.tier}`}
          </span>
        </div>

        {/* Action Buttons (Save & Compare) */}
        <div
          className="absolute top-3 right-3 flex items-center gap-1.5 z-20"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => onToggleCompare?.(pet)}
            title={isCompared ? "Remove from Compare" : "Compare Pet"}
            className={`flex h-8 px-2.5 items-center gap-1 text-[10px] font-display font-bold transition-all rounded-full ${
              isCompared
                ? "bg-[#F59E0B] text-white shadow-xs"
                : "bg-white/90 dark:bg-stone-900/90 text-stone-700 dark:text-stone-300 hover:bg-[#F59E0B] hover:text-white shadow-xs"
            }`}
          >
            <i className="fa-solid fa-scale-balanced text-[10px]"></i>
            <span className="hidden xs:inline">{isCompared ? "COMP" : "+LOG"}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite?.(pet)}
            title={isFavorite ? "Remove from Saved" : "Save Pet"}
            className={`flex h-8 w-8 items-center justify-center transition-all rounded-full shadow-xs ${
              isFavorite
                ? "bg-[#F59E0B] text-white shadow-xs"
                : "bg-white/90 dark:bg-stone-900/90 text-stone-700 dark:text-stone-300 hover:bg-[#F59E0B] hover:text-white"
            }`}
          >
            <i className="fa-solid fa-heart text-[10px]"></i>
          </button>
        </div>
      </div>

      {/* Minimal Info Body */}
      <div className="flex flex-1 flex-col justify-between pt-3.5 pb-1">
        <div>
          <div className="flex items-center justify-between gap-1.5">
            <h3 className="font-display font-extrabold text-xl text-stone-900 dark:text-white group-hover:text-[#F59E0B] transition-colors truncate">
              {pet.name}
            </h3>
            <span className="bg-[#FEF9C3] dark:bg-stone-800 text-stone-800 dark:text-stone-200 px-2.5 py-0.5 rounded-full font-display text-[10px] font-bold shrink-0">
              {pet.speciesCategory}
            </span>
          </div>

          <p className="mt-1 font-body text-xs text-stone-500 dark:text-stone-400 font-medium truncate">
            {pet.breed}
          </p>
        </div>

        {/* Distance & View Details CTA */}
        <div className="pt-2 flex items-center justify-between border-t border-stone-100 dark:border-stone-800 text-xs">
          <span className="flex items-center gap-1 text-stone-500 dark:text-stone-400 font-medium text-[11px]">
            <i className="fa-solid fa-location-dot text-[#F59E0B] text-xs"></i>
            {pet.distance} away
          </span>

          <button
            type="button"
            className="flex items-center gap-1 bg-[#F59E0B] text-white px-4 py-1.5 rounded-full font-display text-xs font-bold shadow-xs group-hover:scale-105 transition-transform"
          >
            <span>View Details</span>
            <i className="fa-solid fa-arrow-right text-[9px]"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
