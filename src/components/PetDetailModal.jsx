import React, { useEffect } from "react";

export function PetDetailModal({
  pet,
  onClose,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  onStartAdopt,
}) {
  // ESC key listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!pet) return null;

  const isMythic = pet.isLegendary || pet.tier === "S";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-stone-900/60 backdrop-blur-md animate-fade-in overflow-y-auto"
    >
      {/* Big Spacious Horizontal Modal Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl rounded-[40px] bg-white dark:bg-stone-900 shadow-2xl transition-all overflow-hidden my-auto border-0 p-6 sm:p-10"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#FEF9C3] dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-[#F59E0B] hover:text-white transition shadow-sm"
          title="Close (Esc)"
        >
          <i className="fa-solid fa-xmark text-lg"></i>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Pet Photo & Quick Actions (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col items-center text-center space-y-6">
            {/* Top Badges */}
            <div className="w-full flex items-center justify-between gap-3">
              <span className={`px-4 py-1.5 rounded-full font-display text-xs font-extrabold flex items-center gap-1.5 shadow-xs ${
                isMythic ? "bg-[#F59E0B] text-white" : "bg-[#FEF9C3] text-stone-900"
              }`}>
                <i className={`fa-solid ${isMythic ? "fa-wand-magic-sparkles" : "fa-shield"} text-xs`}></i>
                {isMythic ? `${pet.tier} MYTHIC SPECIES` : `TIER ${pet.tier}`}
              </span>

              <span className="bg-[#FEF9C3] dark:bg-stone-800 text-stone-700 dark:text-stone-300 px-3.5 py-1.5 rounded-full font-body text-xs font-bold flex items-center gap-1.5">
                <i className="fa-solid fa-location-dot text-[#F59E0B] text-xs"></i>
                {pet.distance} away
              </span>
            </div>

            {/* Large Pet Image Frame */}
            <div className="relative aspect-square w-full max-w-[320px] rounded-[32px] overflow-hidden bg-[#FEF9C3] dark:bg-stone-800 p-3 shadow-lg">
              <img
                src={pet.image}
                alt={pet.name}
                className="h-full w-full object-cover rounded-[24px]"
              />
            </div>

            {/* Quick Action Buttons */}
            <div className="w-full flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onToggleCompare(pet)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 font-display text-xs font-extrabold rounded-full transition shadow-xs ${
                  isCompared
                    ? "bg-[#F59E0B] text-white"
                    : "bg-[#FEF9C3] dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-[#F59E0B] hover:text-white"
                }`}
              >
                <i className="fa-solid fa-scale-balanced text-xs"></i>
                <span>{isCompared ? "Compared" : "Add to Compare"}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(pet)}
                className={`flex h-11 w-11 items-center justify-center rounded-full transition shadow-xs ${
                  isFavorite
                    ? "bg-[#F59E0B] text-white"
                    : "bg-[#FEF9C3] dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-[#F59E0B] hover:text-white"
                }`}
                title={isFavorite ? "Saved" : "Save Pet"}
              >
                <i className="fa-solid fa-heart text-sm"></i>
              </button>
            </div>
          </div>

          {/* Right Column: Pet Details & Story (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Header Title & Category */}
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-stone-900 dark:text-white">
                  {pet.name}
                </h2>
                <span className="bg-[#FEF9C3] dark:bg-stone-800 text-stone-900 dark:text-white px-3.5 py-1 rounded-full font-display text-xs font-extrabold">
                  {pet.speciesCategory}
                </span>
              </div>
              <p className="font-body text-sm text-[#F59E0B] font-bold mt-2 flex items-center gap-1.5">
                <i className="fa-solid fa-sparkles text-xs"></i>
                Observation: {pet.usp}
              </p>
            </div>

            {/* 4 Spacious Spec Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-display">
              <div className="bg-[#FEF9C3] dark:bg-stone-800 p-4 rounded-2xl text-center">
                <span className="block text-[11px] font-bold text-stone-500 uppercase">Gender</span>
                <span className="block text-sm font-extrabold text-stone-900 dark:text-white mt-1">{pet.gender}</span>
              </div>

              <div className="bg-[#FEF9C3] dark:bg-stone-800 p-4 rounded-2xl text-center">
                <span className="block text-[11px] font-bold text-stone-500 uppercase">Age</span>
                <span className="block text-sm font-extrabold text-stone-900 dark:text-white mt-1">{pet.age}</span>
              </div>

              <div className="bg-[#FEF9C3] dark:bg-stone-800 p-4 rounded-2xl text-center">
                <span className="block text-[11px] font-bold text-stone-500 uppercase">Weight</span>
                <span className="block text-sm font-extrabold text-stone-900 dark:text-white mt-1">{pet.weight}</span>
              </div>

              <div className="bg-[#FEF9C3] dark:bg-stone-800 p-4 rounded-2xl text-center">
                <span className="block text-[11px] font-bold text-stone-500 uppercase">Breed</span>
                <span className="block text-sm font-extrabold text-stone-900 dark:text-white truncate mt-1">{pet.breed}</span>
              </div>
            </div>

            {/* Sanctuary Care Record */}
            <div className="space-y-2">
              <h3 className="font-display font-extrabold text-base text-stone-900 dark:text-white flex items-center gap-2">
                <i className="fa-solid fa-book-open text-[#F59E0B] text-sm"></i>
                Sanctuary Care Record
              </h3>
              <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300 font-body bg-[#FEF9C3]/60 dark:bg-stone-800/50 p-4 sm:p-5 rounded-2xl font-medium">
                {pet.story}
              </p>
            </div>

            {/* Traits & Behaviors */}
            <div className="space-y-2">
              <span className="font-display text-xs font-bold text-stone-400 uppercase tracking-wider">Personality & Behaviors:</span>
              <div className="flex flex-wrap gap-2">
                {pet.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-display text-xs font-bold text-stone-800 dark:text-stone-200 bg-[#FEF9C3] dark:bg-stone-800 px-3 py-1 rounded-full flex items-center gap-1.5"
                  >
                    <i className="fa-solid fa-tag text-[10px] text-[#F59E0B]"></i>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Caretaker & Action Footer Card */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FEF9C3] dark:bg-stone-800 p-4 rounded-2xl">
              <div className="flex items-center gap-3">
                <img
                  src={pet.caretaker.avatar}
                  alt={pet.caretaker.name}
                  className="h-12 w-12 rounded-full object-cover border-2 border-[#F59E0B] shadow-xs"
                />
                <div>
                  <h4 className="font-display font-extrabold text-sm text-stone-900 dark:text-white">{pet.caretaker.name}</h4>
                  <p className="font-body text-xs text-stone-500 font-semibold">{pet.caretaker.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-full font-display text-xs font-bold bg-white dark:bg-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100"
                >
                  Close Window
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartAdopt(pet);
                  }}
                  className="flex items-center gap-2 bg-[#F59E0B] text-white px-6 py-2.5 rounded-full font-display text-xs font-extrabold hover:bg-amber-600 transition shadow-md"
                >
                  <i className="fa-solid fa-paw text-xs"></i>
                  <span>Adopt {pet.name}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
