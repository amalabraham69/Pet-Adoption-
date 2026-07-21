import React from "react";

export function CompareDrawer({
  comparedPets,
  onRemoveCompare,
  onClearCompare,
  onClose,
  onSelectPet,
}) {
  if (comparedPets.length === 0) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-4 bg-stone-900/40 backdrop-blur-md animate-fade-in-up">
      <div className="mx-auto max-w-5xl rounded-[32px] bg-white dark:bg-stone-900 border-0 p-5 shadow-2xl space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-3">
          <div className="flex items-center gap-2 font-display">
            <i className="fa-solid fa-scale-balanced text-[#F59E0B] text-sm"></i>
            <h3 className="text-xs font-extrabold text-stone-900 dark:text-white uppercase tracking-wide">
              Pet Comparison ({comparedPets.length}/3 Selected)
            </h3>
          </div>
          <div className="flex items-center gap-3 font-display text-xs">
            <button
              type="button"
              onClick={onClearCompare}
              className="text-stone-400 hover:text-[#F59E0B] transition flex items-center gap-1 font-bold"
            >
              <i className="fa-solid fa-trash text-xs"></i> Clear All
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FEF9C3] dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-[#F59E0B] hover:text-white transition"
            >
              <i className="fa-solid fa-xmark text-xs"></i>
            </button>
          </div>
        </div>

        {/* Side-by-side comparison grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 overflow-x-auto">
          {comparedPets.map((pet) => (
            <div
              key={pet.slug}
              className="relative flex flex-col justify-between rounded-2xl bg-[#FEF9C3] dark:bg-stone-800 p-3.5 border-0 shadow-xs"
            >
              <button
                type="button"
                onClick={() => onRemoveCompare(pet)}
                className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white dark:bg-stone-700 text-stone-500 hover:text-[#F59E0B] transition shadow-xs"
              >
                <i className="fa-solid fa-xmark text-xs"></i>
              </button>

              <div className="flex items-center gap-3">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="h-12 w-12 rounded-xl object-cover shadow-xs"
                />
                <div>
                  <h4 className="font-display font-extrabold text-sm text-stone-900 dark:text-white truncate">{pet.name}</h4>
                  <span className="font-body text-[11px] text-[#F59E0B] font-bold block truncate">
                    {pet.breed}
                  </span>
                </div>
              </div>

              <div className="mt-3 space-y-1 font-display text-[11px]">
                <div className="flex justify-between text-stone-500">
                  <span>Note:</span>
                  <span className="font-bold text-stone-900 dark:text-white text-right truncate max-w-[140px]">{pet.usp}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Age:</span>
                  <span className="font-bold text-stone-900 dark:text-white">{pet.age}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Weight:</span>
                  <span className="font-bold text-stone-900 dark:text-white">{pet.weight}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Distance:</span>
                  <span className="font-bold text-stone-900 dark:text-white">{pet.distance}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPet(pet)}
                className="mt-3 w-full bg-white dark:bg-stone-800 hover:bg-[#F59E0B] hover:text-white text-stone-900 dark:text-white font-display font-bold text-xs py-1.5 rounded-full transition flex items-center justify-center gap-1 shadow-xs border-0"
              >
                <span>View Details</span>
                <i className="fa-solid fa-arrow-right text-[10px]"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
