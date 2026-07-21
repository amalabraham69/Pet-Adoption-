import React from "react";

export function Navbar({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  darkMode,
  toggleDarkMode,
  favoritesCount,
  showFavoritesOnly,
  setShowFavoritesOnly,
  comparedCount,
  onOpenCompare,
}) {
  const navItems = [
    { id: "home", label: "Home", icon: "fa-solid fa-house" },
    { id: "pets", label: "Pets Catalog", icon: "fa-solid fa-paw" },
    { id: "story", label: "Our Story", icon: "fa-solid fa-heart" },
    { id: "about", label: "Caretakers", icon: "fa-solid fa-user-group" },
    { id: "guide", label: "Adoption Guide", icon: "fa-solid fa-book-open" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-stone-900/95 backdrop-blur-md shadow-sm border-b border-stone-100 dark:border-stone-800">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-3">
        {/* Brand Logo */}
        <div
          onClick={() => {
            setActiveTab("home");
            setShowFavoritesOnly(false);
          }}
          className="flex items-center gap-2.5 cursor-pointer select-none shrink-0 group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B] text-white shadow-xs group-hover:scale-110 transition-transform">
            <i className="fa-solid fa-paw text-sm"></i>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-extrabold text-xl text-stone-900 dark:text-white tracking-tight leading-none">
                Furrytale
              </span>
              <span className="rounded bg-[#FEF9C3] px-1.5 py-0.5 font-display text-[9px] font-bold text-stone-700 uppercase tracking-wider">
                Haven
              </span>
            </div>
            <span className="block font-body text-[10px] text-stone-500 dark:text-stone-400 font-semibold tracking-wide">
              Find your playful companion
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id && !showFavoritesOnly;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id === "pets") setShowFavoritesOnly(false);
                }}
                className={`flex items-center gap-1.5 px-4 py-2 font-display text-xs font-bold transition-all duration-200 rounded-lg ${
                  isActive
                    ? "bg-[#F59E0B] text-white shadow-xs"
                    : "text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:bg-[#FEF9C3] dark:hover:bg-stone-800"
                }`}
              >
                <i className={`${item.icon} text-xs`}></i>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Search bar */}
          {activeTab === "pets" && (
            <div className="hidden md:flex relative w-44 lg:w-56">
              <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-2.5 text-xs text-stone-400"></i>
              <input
                type="text"
                placeholder="Search cute pets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#FEF9C3] dark:bg-stone-800 pl-9 pr-3 py-2 font-body text-xs text-stone-900 dark:text-white placeholder:text-stone-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B] transition-all"
              />
            </div>
          )}

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleDarkMode}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FEF9C3] dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-amber-200 transition"
            title="Toggle Theme"
          >
            <i className={`fa-solid ${darkMode ? "fa-sun text-amber-400" : "fa-moon text-stone-700"} text-xs`}></i>
          </button>

          {/* Saved Button */}
          <button
            type="button"
            onClick={() => {
              setActiveTab("pets");
              setShowFavoritesOnly((prev) => !prev);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 font-display text-xs font-bold rounded-lg transition-all ${
              showFavoritesOnly
                ? "bg-[#F59E0B] text-white shadow-xs"
                : "bg-[#FEF9C3] dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-amber-200"
            }`}
          >
            <i className="fa-solid fa-heart text-xs"></i>
            <span className="hidden sm:inline">Saved</span>
            <span className="bg-white/90 dark:bg-stone-900 text-stone-900 dark:text-white px-1.5 py-0.5 rounded text-[10px] font-extrabold">
              {favoritesCount}
            </span>
          </button>

          {/* Compare Button */}
          {comparedCount > 0 && (
            <button
              type="button"
              onClick={onOpenCompare}
              className="flex items-center gap-1.5 bg-[#F59E0B] text-white px-3 py-1.5 font-display text-xs font-bold rounded-lg shadow-xs"
            >
              <i className="fa-solid fa-scale-balanced"></i>
              <span className="hidden sm:inline">Compare</span>
              <span className="bg-black/10 px-1.5 py-0.5 rounded text-[10px]">
                {comparedCount}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Nav Bar — full width rectangular strip below header */}
      <div className="lg:hidden flex items-center justify-around bg-[#FEF9C3] dark:bg-stone-800 border-t border-stone-100 dark:border-stone-700 px-2 py-1.5">
        {navItems.map((item) => {
          const isActive = activeTab === item.id && !showFavoritesOnly;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                if (item.id === "pets") setShowFavoritesOnly(false);
              }}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 font-display text-[9px] font-bold rounded-lg transition-all ${
                isActive
                  ? "bg-[#F59E0B] text-white shadow-xs"
                  : "text-stone-500 dark:text-stone-400"
              }`}
            >
              <i className={`${item.icon} text-xs`}></i>
              <span>{item.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
