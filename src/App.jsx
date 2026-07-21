import React, { useState, useMemo, useEffect } from "react";
import { pets } from "./data/pets";
import { Navbar } from "./components/Navbar";
import { PetCard } from "./components/PetCard";
import { PetDetailModal } from "./components/PetDetailModal";
import { AdoptModal } from "./components/AdoptModal";
import { CompareDrawer } from "./components/CompareDrawer";
import { ScrollFade } from "./components/ScrollFade";
import { LandingPage } from "./pages/LandingPage";
import { StoryPage } from "./pages/StoryPage";
import { AboutUsPage } from "./pages/AboutUsPage";
import { AdoptionGuidePage } from "./pages/AdoptionGuidePage";

export default function App() {
  // Navigation & Page State - Default to 'home' landing page!
  const [activeTab, setActiveTab] = useState("home");

  // Scroll to top whenever page tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTier, setSelectedTier] = useState("All");

  // Interaction States
  const [favorites, setFavorites] = useState([]);
  const [comparedSlugs, setComparedSlugs] = useState([]);

  // Active Modals & Views
  const [selectedPet, setSelectedPet] = useState(null);
  const [adoptingPet, setAdoptingPet] = useState(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Toggle Dark Mode
  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // Toggle Favorite / Saved
  const handleToggleFavorite = (pet) => {
    setFavorites((prev) =>
      prev.includes(pet.slug)
        ? prev.filter((id) => id !== pet.slug)
        : [...prev, pet.slug]
    );
  };

  // Toggle Compare
  const handleToggleCompare = (pet) => {
    setComparedSlugs((prev) => {
      if (prev.includes(pet.slug)) {
        return prev.filter((id) => id !== pet.slug);
      }
      if (prev.length >= 3) {
        alert("You can compare up to 3 pet entries at a time!");
        return prev;
      }
      return [...prev, pet.slug];
    });
  };

  // Filter Logic
  const filteredPets = useMemo(() => {
    return pets.filter((pet) => {
      if (selectedCategory !== "All" && pet.speciesCategory !== selectedCategory) {
        return false;
      }
      if (selectedTier !== "All" && pet.tier !== selectedTier) {
        return false;
      }
      if (showFavoritesOnly && !favorites.includes(pet.slug)) {
        return false;
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = pet.name.toLowerCase().includes(query);
        const matchesBreed = pet.breed.toLowerCase().includes(query);
        const matchesUSP = pet.usp.toLowerCase().includes(query);
        const matchesStory = pet.story.toLowerCase().includes(query);
        const matchesTags = pet.tags.some((t) => t.toLowerCase().includes(query));
        return matchesName || matchesBreed || matchesUSP || matchesStory || matchesTags;
      }
      return true;
    });
  }, [searchQuery, selectedCategory, selectedTier, showFavoritesOnly, favorites]);

  // Compared Pets List
  const comparedPetsList = useMemo(() => {
    return pets.filter((p) => comparedSlugs.includes(p.slug));
  }, [comparedSlugs]);

  const categories = [
    { name: "All", label: "All Friends", icon: "fa-solid fa-paw" },
    { name: "Dogs", label: "Dogs", icon: "fa-solid fa-dog" },
    { name: "Cats", label: "Cats", icon: "fa-solid fa-cat" },
    { name: "Legendary", label: "Mythic Realm", icon: "fa-solid fa-wand-magic-sparkles" },
    { name: "Exotic", label: "Exotics", icon: "fa-solid fa-dragon" },
    { name: "Small Pets & Birds", label: "Birds & Small", icon: "fa-solid fa-feather-pointed" },
  ];

  return (
    <div className="min-h-screen bg-[#FFFBEB] dark:bg-stone-950 text-stone-900 dark:text-white transition-colors duration-300 font-body relative">
      {/* Global Paw Icon Decoration — consistent amber, center paw is largest */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Top-left */}
        <i className="fa-solid fa-paw absolute" style={{ color: "#D97706", opacity: 0.18, fontSize: "180px", top: "2%", left: "-4%", transform: "rotate(-22deg)" }}></i>
        {/* Top-center */}
        <i className="fa-solid fa-paw absolute" style={{ color: "#D97706", opacity: 0.12, fontSize: "110px", top: "6%", left: "55%", transform: "rotate(10deg)" }}></i>
        {/* Mid-right */}
        <i className="fa-solid fa-paw absolute" style={{ color: "#D97706", opacity: 0.15, fontSize: "155px", top: "40%", right: "-3%", transform: "rotate(14deg)" }}></i>
        {/* Mid-center — LARGEST */}
        <i className="fa-solid fa-paw absolute" style={{ color: "#D97706", opacity: 0.10, fontSize: "260px", top: "42%", left: "35%", transform: "rotate(-8deg)" }}></i>
        {/* Lower-left */}
        <i className="fa-solid fa-paw absolute" style={{ color: "#D97706", opacity: 0.18, fontSize: "165px", top: "70%", left: "-5%", transform: "rotate(28deg)" }}></i>
        {/* Bottom-right */}
        <i className="fa-solid fa-paw absolute" style={{ color: "#D97706", opacity: 0.15, fontSize: "120px", top: "85%", right: "1%", transform: "rotate(-12deg)" }}></i>
      </div>

      {/* Top Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        favoritesCount={favorites.length}
        showFavoritesOnly={showFavoritesOnly}
        setShowFavoritesOnly={setShowFavoritesOnly}
        comparedCount={comparedSlugs.length}
        onOpenCompare={() => {}}
      />

      {/* Main Body Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 space-y-8 relative z-10">
        {/* TAB: LANDING HOME PAGE (DEFAULT) */}
        {activeTab === "home" && (
          <LandingPage
            onExplorePets={() => setActiveTab("pets")}
            onSelectPet={setSelectedPet}
          />
        )}

        {/* TAB: STORY */}
        {activeTab === "story" && (
          <StoryPage onExplorePets={() => setActiveTab("pets")} />
        )}

        {/* TAB: ABOUT US (CARETAKERS) */}
        {activeTab === "about" && (
          <AboutUsPage onExplorePets={() => setActiveTab("pets")} />
        )}

        {/* TAB: ADOPTION GUIDE */}
        {activeTab === "guide" && (
          <AdoptionGuidePage onExplorePets={() => setActiveTab("pets")} />
        )}

        {/* TAB: PETS CATALOG */}
        {activeTab === "pets" && (
          <div className="space-y-8">
            {/* Hero Banner inside catalog */}
            {!showFavoritesOnly && !searchQuery && selectedCategory === "All" && (
              <ScrollFade>
                <div className="relative overflow-hidden rounded-[36px] bg-[#FEF9C3] dark:bg-stone-900 p-6 sm:p-10 shadow-sm border-0">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="space-y-2 text-center sm:text-left">
                      <div className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-stone-800 px-4 py-1 font-display text-xs font-bold text-[#F59E0B] shadow-xs">
                        <i className="fa-solid fa-heart text-xs"></i>
                        <span>SANCTUARY CATALOG</span>
                      </div>
                      <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-stone-900 dark:text-white">
                        Discover Your Companion
                      </h1>
                      <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-xl font-body font-medium">
                        Browse 50 loving pets and mythic species ready for sanctuary adoption.
                      </p>
                    </div>

                    <div className="flex items-center gap-3 font-display">
                      <div className="bg-white dark:bg-stone-800 px-4 py-2.5 rounded-2xl text-center shadow-xs">
                        <span className="block font-extrabold text-[#F59E0B] text-lg">50</span>
                        <span className="text-[10px] text-stone-500 font-bold uppercase">Animals</span>
                      </div>
                      <div className="bg-white dark:bg-stone-800 px-4 py-2.5 rounded-2xl text-center shadow-xs">
                        <span className="block font-extrabold text-stone-900 dark:text-white text-lg">100%</span>
                        <span className="text-[10px] text-stone-500 font-bold uppercase">Healthy</span>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollFade>
            )}

            {/* Category Filter Pills Bar */}
            <ScrollFade>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 overflow-x-auto pb-2 scrollbar-none">
                  {/* Category Pill Buttons */}
                  <div className="flex items-center gap-2 min-w-max">
                    {categories.map((cat) => {
                      const isActive = selectedCategory === cat.name && !showFavoritesOnly;
                      return (
                        <button
                          key={cat.name}
                          type="button"
                          onClick={() => {
                            setSelectedCategory(cat.name);
                            setShowFavoritesOnly(false);
                          }}
                          className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-display text-xs font-extrabold transition-all duration-200 border-0 ${
                            isActive
                              ? "bg-[#F59E0B] text-white shadow-md scale-[1.03]"
                              : "bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-[#FEF9C3] dark:hover:bg-stone-800 shadow-xs"
                          }`}
                        >
                          <i className={`${cat.icon} text-xs`}></i>
                          <span>{cat.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Rank Tier Dropdown */}
                  <div className="hidden sm:flex items-center gap-2 font-display text-xs bg-white dark:bg-stone-900 px-4 py-2 rounded-full shadow-xs shrink-0 border-0">
                    <i className="fa-solid fa-sliders text-[#F59E0B]"></i>
                    <span className="text-stone-500 dark:text-stone-400 font-bold">Tier:</span>
                    <select
                      value={selectedTier}
                      onChange={(e) => setSelectedTier(e.target.value)}
                      className="bg-transparent font-extrabold text-stone-900 dark:text-white focus:outline-none cursor-pointer"
                    >
                      <option value="All">All Tiers (S to D)</option>
                      <option value="S">S Tier — Mythical</option>
                      <option value="A">A Tier — Exotic</option>
                      <option value="B">B Tier — Canines</option>
                      <option value="C">C Tier — Felines</option>
                      <option value="D">D Tier — Small Pets</option>
                    </select>
                  </div>
                </div>

                {/* Active Filter Notification Bar */}
                {(selectedCategory !== "All" || selectedTier !== "All" || showFavoritesOnly || searchQuery) && (
                  <div className="flex items-center justify-between bg-[#FEF9C3] dark:bg-stone-900 rounded-full px-5 py-2.5 font-display text-xs border-0 shadow-xs">
                    <span className="text-stone-800 dark:text-stone-200 font-bold">
                      Showing <strong className="text-[#F59E0B] font-extrabold">{filteredPets.length} companions</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory("All");
                        setSelectedTier("All");
                        setShowFavoritesOnly(false);
                        setSearchQuery("");
                      }}
                      className="flex items-center gap-1.5 font-extrabold text-[#F59E0B] hover:underline"
                    >
                      <i className="fa-solid fa-rotate-left text-xs"></i> Reset Filters
                    </button>
                  </div>
                )}
              </div>
            </ScrollFade>

            {/* Featured Mythical Realm Section */}
            {(selectedCategory === "All" || selectedCategory === "Legendary") && !showFavoritesOnly && !searchQuery && (
              <ScrollFade>
                <section className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F59E0B] text-white font-bold text-sm shadow-xs">
                      <i className="fa-solid fa-wand-magic-sparkles text-xs"></i>
                    </div>
                    <div>
                      <h2 className="font-display font-extrabold text-2xl text-stone-900 dark:text-white leading-tight">
                        Mythical Realm Companions
                      </h2>
                      <p className="font-body text-xs text-stone-500 dark:text-stone-400 font-semibold">
                        S Tier Legendary creatures available for enchanted sanctuary adoption
                      </p>
                    </div>
                  </div>

                  {/* 3 Columns Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pets
                      .filter((p) => p.isLegendary)
                      .slice(0, 3)
                      .map((pet, idx) => (
                        <ScrollFade key={pet.slug} delayMs={idx * 100}>
                          <PetCard
                            pet={pet}
                            isFavorite={favorites.includes(pet.slug)}
                            onToggleFavorite={handleToggleFavorite}
                            isCompared={comparedSlugs.includes(pet.slug)}
                            onToggleCompare={handleToggleCompare}
                            onSelectPet={setSelectedPet}
                          />
                        </ScrollFade>
                      ))}
                  </div>
                </section>
              </ScrollFade>
            )}

            {/* All Sanctuary Pets Grid Section (STRICT 3 COLUMNS MAX FOR SPACIOUS UN-CRAMMED LAYOUT) */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-extrabold text-2xl text-stone-900 dark:text-white flex items-center gap-2">
                  <i className="fa-solid fa-paw text-[#F59E0B] text-lg"></i>
                  {showFavoritesOnly
                    ? "Your Saved Favorites"
                    : selectedCategory === "All"
                    ? "Sanctuary Catalog"
                    : `${selectedCategory} Collection`}
                </h2>
                <span className="bg-[#FEF9C3] dark:bg-stone-800 text-stone-900 dark:text-white px-3.5 py-1 rounded-full font-display text-xs font-extrabold shadow-xs">
                  {filteredPets.length} Companion{filteredPets.length === 1 ? "" : "s"}
                </span>
              </div>

              {filteredPets.length === 0 ? (
                <div className="rounded-[32px] p-12 text-center space-y-4 bg-white dark:bg-stone-900 shadow-sm border-0">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FEF9C3] text-[#F59E0B] text-2xl">
                    <i className="fa-solid fa-face-sad-tear"></i>
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-stone-900 dark:text-white">No pet matches found</h3>
                  <p className="font-body text-xs text-stone-500 dark:text-stone-400 max-w-sm mx-auto font-medium">
                    Try adjusting your search terms or filter pills to discover all 50 cute sanctuary pets.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All");
                      setSelectedTier("All");
                      setShowFavoritesOnly(false);
                      setSearchQuery("");
                    }}
                    className="bg-[#F59E0B] text-white px-6 py-2.5 rounded-full font-display text-xs font-bold hover:bg-amber-600 shadow-md transition"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                /* 3 COLUMNS GRID MAX (grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8) FOR ROOMY UN-CRAMMED CARDS */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
                  {filteredPets.map((pet, idx) => (
                    <ScrollFade key={pet.slug} delayMs={(idx % 3) * 60}>
                      <PetCard
                        pet={pet}
                        isFavorite={favorites.includes(pet.slug)}
                        onToggleFavorite={handleToggleFavorite}
                        isCompared={comparedSlugs.includes(pet.slug)}
                        onToggleCompare={handleToggleCompare}
                        onSelectPet={setSelectedPet}
                      />
                    </ScrollFade>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-white dark:bg-stone-900 py-10 font-body text-xs text-stone-700 dark:text-stone-300 shadow-md relative z-10 border-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F59E0B] text-white font-bold text-base shadow-xs">
              <i className="fa-solid fa-paw"></i>
            </div>
            <div>
              <span className="font-extrabold font-display text-base text-stone-900 dark:text-white block">Furrytale Pet Sanctuary</span>
              <span className="text-stone-500 dark:text-stone-400 text-xs font-medium">Playful Adoption Platform • 50 Inhabitants</span>
            </div>
          </div>

          <div className="text-stone-500 dark:text-stone-400 text-xs font-semibold flex items-center gap-1.5">
            <span>Made with love for pets</span>
            <i className="fa-solid fa-heart text-[#F59E0B] text-xs"></i>
          </div>
        </div>
      </footer>

      {/* Modals & Comparison Drawer */}
      <PetDetailModal
        pet={selectedPet}
        onClose={() => setSelectedPet(null)}
        isFavorite={selectedPet ? favorites.includes(selectedPet.slug) : false}
        onToggleFavorite={handleToggleFavorite}
        isCompared={selectedPet ? comparedSlugs.includes(selectedPet.slug) : false}
        onToggleCompare={handleToggleCompare}
        onStartAdopt={(pet) => setAdoptingPet(pet)}
      />

      <AdoptModal
        pet={adoptingPet}
        onClose={() => setAdoptingPet(null)}
      />

      <CompareDrawer
        comparedPets={comparedPetsList}
        onRemoveCompare={handleToggleCompare}
        onClearCompare={() => setComparedSlugs([])}
        onClose={() => setComparedSlugs([])}
        onSelectPet={setSelectedPet}
      />
    </div>
  );
}
