import React, { useState, useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Sparkles,
  Search,
  Heart,
  Scale,
  ShieldCheck,
  PhoneCall,
  SlidersHorizontal,
  Compass,
  CheckCircle2,
  Bookmark,
  Sun,
  Moon
} from "lucide-react";
import { pets, tiers, type Pet, type Tier } from "@/data/pets";
import { PetCard } from "@/components/PetCard";
import { PetDetailModal } from "@/components/PetDetailModal";
import { AdoptModal } from "@/components/AdoptModal";
import { CompareDrawer } from "@/components/CompareDrawer";
import { ScrollFade } from "@/components/ScrollFade";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Furrytale — Mythic & Domestic Pet Adoption Sanctuary" },
      {
        name: "description",
        content:
          "Discover real domestic pets & whimsical legendary companions. Full stories, unique selling points, and heartwarming adoption experiences.",
      },
      { property: "og:title", content: "Furrytale Adoption Sanctuary" },
      {
        property: "og:description",
        content: "Adopt your perfect pet companion — real or legendary.",
      },
    ],
  }),
});

function Index() {
  // Navigation & Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedTier, setSelectedTier] = useState<Tier | "All">("All");

  // Interaction States
  const [favorites, setFavorites] = useState<string[]>([]);
  const [comparedSlugs, setComparedSlugs] = useState<string[]>([]);

  // Active Modals
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [adoptingPet, setAdoptingPet] = useState<Pet | null>(null);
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

  // Toggle Favorite
  const handleToggleFavorite = (pet: Pet) => {
    setFavorites((prev) =>
      prev.includes(pet.slug)
        ? prev.filter((id) => id !== pet.slug)
        : [...prev, pet.slug]
    );
  };

  // Toggle Compare
  const handleToggleCompare = (pet: Pet) => {
    setComparedSlugs((prev) => {
      if (prev.includes(pet.slug)) {
        return prev.filter((id) => id !== pet.slug);
      }
      if (prev.length >= 3) {
        alert("You can compare up to 3 pets at a time!");
        return prev;
      }
      return [...prev, pet.slug];
    });
  };

  // Filter Logic
  const filteredPets = useMemo(() => {
    return pets.filter((pet) => {
      // Category filter
      if (selectedCategory !== "All" && pet.speciesCategory !== selectedCategory) {
        return false;
      }
      // Tier filter
      if (selectedTier !== "All" && pet.tier !== selectedTier) {
        return false;
      }
      // Favorites filter
      if (showFavoritesOnly && !favorites.includes(pet.slug)) {
        return false;
      }
      // Search query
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

  const categories = ["All", "Legendary", "Exotic", "Dogs", "Cats", "Small Pets & Birds"];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Top Header / Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
              <Sparkles className="h-6 w-6 text-emerald-300 animate-pulse" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-foreground">
                Furry<span className="text-emerald-700 dark:text-emerald-400">tale</span>
              </span>
              <span className="hidden sm:inline-block ml-2 rounded-full bg-emerald-100 dark:bg-emerald-950/80 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                Sanctuary & Vault
              </span>
            </div>
          </div>

          {/* Center Search Input */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search pets, unique stories, or traits (e.g. 'flame', 'cuddle')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-input bg-secondary/40 pl-10 pr-4 py-2 text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary/50 text-foreground hover:bg-secondary transition"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-emerald-700" />}
            </button>

            {/* Saved Favorites Button */}
            <button
              type="button"
              onClick={() => setShowFavoritesOnly((prev) => !prev)}
              className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold transition border ${
                showFavoritesOnly
                  ? "bg-rose-500 text-white border-rose-500 shadow-md"
                  : "bg-secondary/60 text-foreground border-border hover:bg-secondary"
              }`}
            >
              <Heart className={`h-4 w-4 ${favorites.length > 0 ? "fill-rose-500 text-rose-500" : ""}`} />
              <span className="hidden sm:inline">Saved</span>
              <span className="rounded-full bg-background px-1.5 py-0.5 text-[10px] font-extrabold text-foreground">
                {favorites.length}
              </span>
            </button>

            {/* Compare Counter Button */}
            {comparedSlugs.length > 0 && (
              <button
                type="button"
                onClick={() => {}}
                className="flex items-center gap-1.5 rounded-full bg-emerald-600 text-white px-3.5 py-2 text-xs font-bold shadow-md animate-fade-in"
              >
                <Scale className="h-4 w-4" />
                <span>Compare</span>
                <span className="rounded-full bg-emerald-950 px-1.5 py-0.5 text-[10px] font-extrabold">
                  {comparedSlugs.length}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-4 pb-3">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search pets, unique stories, traits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-input bg-secondary/40 pl-10 pr-4 py-2 text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-12">
        {/* Hero Section */}
        <ScrollFade>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 p-8 sm:p-12 text-white shadow-2xl border border-emerald-800/40">
            {/* Background Accent glow */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />

            <div className="relative z-10 max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-300 border border-emerald-400/30 backdrop-blur-md">
                <Sparkles className="h-4 w-4 text-emerald-300" />
                Emerald Sanctuary & Mythic Haven
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Find Your Perfect <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-emerald-300 to-amber-200">
                  Companion & Story
                </span>
              </h1>

              <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
                Welcome to Furrytale — where real domestic & exotic pets live alongside whimsical legendary companions. Each creature brings a heartwarming background story and a unique selling point.
              </p>

              {/* Quick Sanctuary Stats */}
              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-emerald-800/60 max-w-md">
                <div>
                  <span className="block text-2xl font-black text-white">50+</span>
                  <span className="text-xs text-emerald-200">Rescued Pets</span>
                </div>
                <div>
                  <span className="block text-2xl font-black text-white">100%</span>
                  <span className="text-xs text-emerald-200">Unique Stories</span>
                </div>
                <div>
                  <span className="block text-2xl font-black text-white">10</span>
                  <span className="text-xs text-emerald-200">Mythic Species</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollFade>

        {/* Category & Tier Filters Bar */}
        <ScrollFade>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setShowFavoritesOnly(false);
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition-all shadow-sm ${
                      selectedCategory === cat && !showFavoritesOnly
                        ? "bg-primary text-primary-foreground shadow-md scale-105"
                        : "bg-card text-foreground border border-border hover:bg-secondary"
                    }`}
                  >
                    {cat === "Legendary" && "✦ "}
                    {cat}
                  </button>
                ))}
              </div>

              {/* Tier Filter dropdown */}
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs font-semibold text-muted-foreground">Rank Tier:</span>
                <select
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value as Tier | "All")}
                  className="rounded-full border border-input bg-card px-3 py-1.5 text-xs font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="All">All Tiers (S to D)</option>
                  <option value="S">S Tier — Legendary</option>
                  <option value="A">A Tier — Exotic</option>
                  <option value="B">B Tier — Dogs</option>
                  <option value="C">C Tier — Cats</option>
                  <option value="D">D Tier — Small Pets</option>
                </select>
              </div>
            </div>

            {/* Active Filter Notification banner */}
            {(selectedCategory !== "All" || selectedTier !== "All" || showFavoritesOnly || searchQuery) && (
              <div className="flex items-center justify-between rounded-2xl bg-secondary/50 px-4 py-2.5 text-xs border border-border">
                <span className="font-semibold text-foreground">
                  Showing {filteredPets.length} pets matching your criteria
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSelectedTier("All");
                    setShowFavoritesOnly(false);
                    setSearchQuery("");
                  }}
                  className="font-bold text-primary hover:underline"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </ScrollFade>

        {/* Featured Legendary Section (Shown when viewing All or Legendary) */}
        {(selectedCategory === "All" || selectedCategory === "Legendary") && !showFavoritesOnly && !searchQuery && (
          <ScrollFade>
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white font-black text-lg shadow-md">
                  S
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                    Meet Our Legendary Companions
                    <Sparkles className="h-4 w-4 text-emerald-500 animate-pulse" />
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Mythical, magical creatures rescued from legendary realms — ready for loving homes.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {pets
                  .filter((p) => p.isLegendary)
                  .slice(0, 4)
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

        {/* All Pets Grid Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">
              {showFavoritesOnly
                ? "Your Saved Favorites"
                : selectedCategory === "All"
                ? "All Sanctuary Companions"
                : `${selectedCategory} Collection`}
            </h2>
            <span className="text-xs font-semibold text-muted-foreground">
              {filteredPets.length} Companion{filteredPets.length === 1 ? "" : "s"} Available
            </span>
          </div>

          {filteredPets.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border p-12 text-center space-y-4">
              <Compass className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
              <h3 className="text-base font-bold text-foreground">No pets match your search</h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Try resetting your category or search query to explore all 50 sanctuary pets.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedTier("All");
                  setShowFavoritesOnly(false);
                  setSearchQuery("");
                }}
                className="rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground shadow-sm hover:opacity-90"
              >
                Clear Search & Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {filteredPets.map((pet, idx) => (
                <ScrollFade key={pet.slug} delayMs={(idx % 5) * 80}>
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
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border bg-card py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-black text-sm">
              F
            </div>
            <div>
              <span className="font-bold text-sm text-foreground">Furrytale Adoption Sanctuary</span>
              <p className="text-xs text-muted-foreground">50 Rescued Pets • Real & Legendary Companions</p>
            </div>
          </div>

          <div className="text-xs text-muted-foreground">
            Crafted with Emerald Sanctuary theme • Desktop-First UI & Micro-interactions
          </div>
        </div>
      </footer>

      {/* Interactive Modals & Drawers */}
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
