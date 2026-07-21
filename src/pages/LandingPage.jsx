import React from "react";
import { pets } from "../data/pets";
import { ScrollFade } from "../components/ScrollFade";

export function LandingPage({ onExplorePets, onSelectPet }) {
  // Grab real sanctuary pet dataset entries for homepage highlights
  const wafflesPet = pets.find((p) => p.name.toLowerCase().includes("waffles")) || pets[11]; // Waffles the Corgi
  const ignisPet = pets.find((p) => p.slug === "baby-dragon") || pets[0]; // Ignis the Ember-Drake
  const celestePet = pets.find((p) => p.slug === "unicorn-foal") || pets[1]; // Celeste the Unicorn Foal
  const spotlightPet = pets.find((p) => p.slug === "husky") || pets[12]; // Luna the Husky for Why Adopt section

  // Featured 6 pets for catalog teaser grid
  const catalogTeaserPets = pets.slice(0, 6);

  const whyAdoptPoints = [
    {
      title: "100% Certified Health & Medical History",
      desc: "Every sanctuary pet undergoes full veterinary check-ups, microchipping, and complete vaccination history prior to adoption.",
      icon: "fa-solid fa-shield-halved",
    },
    {
      title: "Direct Caretaker Matching Dialogue",
      desc: "Connect for a 30-minute dialogue with our sanctuary caretakers to discuss temperament, home habits, and food preferences.",
      icon: "fa-solid fa-comments",
    },
    {
      title: "Lifelong Transition & Care Assistance",
      desc: "Receive customized nutrition schedules, free care guidebooks, and 24/7 ongoing caretaker support post-adoption.",
      icon: "fa-solid fa-house-chimney-heart",
    },
    {
      title: "Domestic & Mythical Variety",
      desc: "From gentle lap cats to rare S-tier mythical companions, discover 50 distinct personalities ready for home.",
      icon: "fa-solid fa-wand-magic-sparkles",
    },
  ];

  const testimonials = [
    {
      name: "Hannah & Dave",
      adopted: "Adopted Waffles (Corgi)",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
      quote: "Waffles brought so much joy into our apartment! The caretaker matching process was seamless and the health logs gave us total peace of mind.",
      rating: 5,
    },
    {
      name: "Dr. Aris Thorne",
      adopted: "Adopted Celeste (Unicorn Foal)",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      quote: "Adopting a mythic companion felt extraordinary. Furrytale Haven provided complete habitat guides and Celeste has been a dream nightlight buddy.",
      rating: 5,
    },
    {
      name: "Maya Lin",
      adopted: "Adopted Thor (Maine Coon)",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
      quote: "Thor is a purring lion of gentle joy. Furrytale's 24/7 care hotline was super helpful during his first week settling in!",
      rating: 5,
    },
    {
      name: "Jake & Priya",
      adopted: "Adopted Sunny (Golden Retriever)",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
      quote: "Sunny is the best addition to our family. The health certification and adoption guide made the entire process stress-free from day one.",
      rating: 5,
    },
    {
      name: "Cleo Navarro",
      adopted: "Adopted Kiko (Kitsune Kit)",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
      quote: "Kiko is an absolute wonder — she plays hide and seek behind curtains all day. The sanctuary team was so warm and thorough during our visit.",
      rating: 5,
    },
    {
      name: "Oliver West",
      adopted: "Adopted Mochi (Ragdoll Cat)",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
      quote: "Mochi goes completely limp in my arms every single time. Pure silk and pure love. 10 out of 10 experience — would recommend Furrytale to everyone.",
      rating: 5,
    },
  ];

  return (
    <div className="space-y-24 max-w-7xl mx-auto py-6">
      {/* SECTION 1: HERO SECTION (CARDLESS - SPACIOUS VIEWPORT WINDOW FIT) */}
      <section className="min-h-[82vh] flex flex-col justify-center py-10">
        <ScrollFade>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF9C3]/90 dark:bg-stone-800/90 px-4 py-1.5 font-display text-xs font-bold text-[#F59E0B] shadow-xs">
                <i className="fa-solid fa-paw text-xs"></i>
                <span>FURRYTALE PET SANCTUARY</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-stone-900 dark:text-white leading-[1.12] tracking-tight">
                Where Every Pet <br />
                <span className="text-[#F59E0B]">Finds A Forever Home</span>
              </h1>

              <p className="text-base text-stone-700 dark:text-stone-300 leading-relaxed font-body font-medium max-w-xl">
                Explore 50 hand-cared domestic animals and mythic companions searching for loving families. Complete health care, verified backgrounds, and full adoption guidance.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4 font-display">
                <button
                  type="button"
                  onClick={onExplorePets}
                  className="bg-[#F59E0B] text-white px-8 py-3.5 rounded-full text-xs font-extrabold hover:bg-amber-600 transition shadow-md flex items-center gap-2"
                >
                  <i className="fa-solid fa-paw text-sm"></i>
                  <span>Browse All 50 Sanctuary Pets</span>
                </button>

                <div className="flex items-center gap-2 text-stone-700 dark:text-stone-300 text-xs font-bold px-3">
                  <i className="fa-solid fa-certificate text-[#F59E0B] text-sm"></i>
                  <span>100% Certified Health Guarantee</span>
                </div>
              </div>

              {/* Live Metric Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 font-display">
                <div className="bg-white/90 dark:bg-stone-800/90 rounded-2xl p-4 text-center shadow-xs">
                  <span className="block font-extrabold text-2xl text-stone-900 dark:text-white">50+</span>
                  <span className="text-[10px] text-stone-500 font-bold uppercase">Active Pets</span>
                </div>
                <div className="bg-white/90 dark:bg-stone-800/90 rounded-2xl p-4 text-center shadow-xs">
                  <span className="block font-extrabold text-2xl text-[#F59E0B]">420+</span>
                  <span className="text-[10px] text-stone-500 font-bold uppercase">Adoptions</span>
                </div>
                <div className="bg-white/90 dark:bg-stone-800/90 rounded-2xl p-4 text-center shadow-xs">
                  <span className="block font-extrabold text-2xl text-stone-900 dark:text-white">10</span>
                  <span className="text-[10px] text-stone-500 font-bold uppercase">Mythic Species</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image Column: RIGHT-FAN STACKED CARD EFFECT */}
            <div className="lg:col-span-5 relative flex justify-center py-12">
              {/* Fixed-height container for the stack */}
              <div className="relative w-[340px] h-[480px]">

                {/* BACK card (Ignis) — slight right tilt, furthest back */}
                <div
                  className="absolute inset-0 rounded-[28px] bg-white dark:bg-stone-800 shadow-lg overflow-hidden border-4 border-white dark:border-stone-700"
                  style={{ transform: "rotate(12deg) translateX(28px) translateY(8px)", zIndex: 1 }}
                >
                  <img src={ignisPet.image} alt={ignisPet.name} className="h-full w-full object-cover" />
                  <span className="absolute bottom-3 left-3 bg-black/50 text-white px-2 py-0.5 rounded-full font-display text-[9px] font-bold backdrop-blur-sm">
                    {ignisPet.name}
                  </span>
                </div>

                {/* MIDDLE card (Celeste) — medium right tilt */}
                <div
                  className="absolute inset-0 rounded-[28px] bg-white dark:bg-stone-800 shadow-xl overflow-hidden border-4 border-white dark:border-stone-700"
                  style={{ transform: "rotate(6deg) translateX(14px) translateY(4px)", zIndex: 2 }}
                >
                  <img src={celestePet.image} alt={celestePet.name} className="h-full w-full object-cover" />
                  <span className="absolute bottom-3 right-3 bg-[#F59E0B] text-white px-2 py-0.5 rounded-full font-display text-[9px] font-bold">
                    {celestePet.name}
                  </span>
                </div>

                {/* FRONT card (Waffles) — centered, highest z-index, no hover effect */}
                <div
                  className="absolute inset-0 rounded-[28px] bg-white dark:bg-stone-900 shadow-2xl overflow-hidden border-4 border-white dark:border-stone-700 cursor-pointer"
                  style={{ zIndex: 3 }}
                  onClick={() => onSelectPet(wafflesPet)}
                >
                  <img src={wafflesPet.image} alt={wafflesPet.name} className="h-full w-full object-cover" />
                  {/* Bottom info overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 rounded-b-[24px]">
                    <span className="font-display font-extrabold text-white text-sm block">{wafflesPet.name}</span>
                    <span className="text-white/80 text-[10px] font-bold flex items-center gap-1">
                      <i className="fa-solid fa-location-dot text-[#FCD34D] text-[9px]"></i> {wafflesPet.distance} away
                    </span>
                  </div>
                  {/* Top badge */}
                  <div className="absolute top-3 left-3 bg-[#F59E0B] text-white px-3 py-1 rounded-full font-display text-[9px] font-extrabold shadow-xs">
                    FEATURED
                  </div>
                </div>

              </div>
            </div>
          </div>
        </ScrollFade>
      </section>

      {/* SECTION 2: PET IMAGE ON LEFT + WHY ADOPT POINTS ON RIGHT (MIN-H VIEWPORT FIT) */}
      <section className="min-h-[80vh] flex flex-col justify-center py-10">
        <ScrollFade>
          <div className="bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm rounded-[40px] p-8 sm:p-14 shadow-sm border-0 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Pet Image Cutout */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative aspect-square w-full max-w-md rounded-[44px] bg-[#FEF9C3] p-4 shadow-md flex items-center justify-center">
                <div className="relative h-full w-full rounded-[36px] overflow-hidden bg-white dark:bg-stone-800 p-2 border-4 border-white dark:border-stone-700 shadow-xs">
                  <img
                    src={spotlightPet.image}
                    alt={spotlightPet.name}
                    className="h-full w-full object-cover rounded-[28px]"
                  />
                  <div className="absolute top-4 left-4 bg-[#F59E0B] text-white px-3.5 py-1 rounded-full font-display text-xs font-extrabold shadow-xs flex items-center gap-1.5">
                    <i className="fa-solid fa-heart text-xs"></i>
                    <span>{spotlightPet.name}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Why Adopt Benefit Points */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF9C3] dark:bg-stone-800 px-3.5 py-1 text-xs font-display font-bold text-stone-900 dark:text-white">
                  <i className="fa-solid fa-circle-check text-[#F59E0B]"></i>
                  <span>WHY ADOPT FROM US</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-stone-900 dark:text-white">
                  Sanctuary Quality & Caring Guidance
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 font-body font-medium leading-relaxed">
                  We match every companion with loving adopters through transparent health records and personalized caretaker consultations.
                </p>
              </div>

              {/* Detailed Points Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {whyAdoptPoints.map((point) => (
                  <div key={point.title} className="bg-[#FEF9C3]/70 dark:bg-stone-800/70 p-4.5 rounded-2xl space-y-2 border-0 shadow-2xs">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F59E0B] text-white shrink-0 shadow-xs">
                        <i className={`${point.icon} text-xs`}></i>
                      </div>
                      <h3 className="font-display font-extrabold text-sm text-stone-900 dark:text-white leading-tight">{point.title}</h3>
                    </div>
                    <p className="text-xs text-stone-600 dark:text-stone-300 font-body font-medium leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollFade>
      </section>

      {/* SECTION 3: MEET OUR FURRY FRIENDS (MIN-H VIEWPORT FIT) */}
      <section className="min-h-[85vh] flex flex-col justify-center space-y-8 py-10">
        <ScrollFade>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF9C3] dark:bg-stone-800 px-3.5 py-1 text-xs font-display font-bold text-[#F59E0B] mb-2">
                <i className="fa-solid fa-paw text-xs"></i>
                <span>SANCTUARY GALLERY</span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-stone-900 dark:text-white">
                Meet Our Furry Friends
              </h2>
              <p className="font-body text-xs text-stone-500 dark:text-stone-400 font-medium mt-1">
                Explore a few of our active sanctuary residents ready for adoption
              </p>
            </div>

            <button
              type="button"
              onClick={onExplorePets}
              className="bg-[#F59E0B] text-white px-7 py-3 rounded-full font-display text-xs font-extrabold hover:bg-amber-600 transition shadow-md flex items-center gap-2 shrink-0"
            >
              <span>Explore Full Pet Catalog</span>
              <i className="fa-solid fa-arrow-right text-xs"></i>
            </button>
          </div>
        </ScrollFade>

        {/* 3-Column Catalog Teaser Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {catalogTeaserPets.map((pet, idx) => (
            <ScrollFade key={pet.slug} delayMs={idx * 80}>
              <div
                onClick={() => onSelectPet(pet)}
                className="group relative flex flex-col justify-between h-[380px] rounded-3xl overflow-hidden bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm p-4 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer border-0"
              >
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#FEF9C3]">
                  <img
                    src={pet.image}
                    alt={pet.name}
                    className="h-full w-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#F59E0B] text-white px-3 py-1 rounded-full font-display text-[10px] font-extrabold shadow-xs">
                    TIER {pet.tier}
                  </span>
                </div>

                <div className="pt-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-extrabold text-xl text-stone-900 dark:text-white group-hover:text-[#F59E0B] transition-colors truncate">
                      {pet.name}
                    </h3>
                    <span className="bg-[#FEF9C3] text-stone-800 px-2.5 py-0.5 rounded-full font-display text-[10px] font-bold">
                      {pet.speciesCategory}
                    </span>
                  </div>
                  <p className="font-body text-xs text-stone-500 dark:text-stone-400 font-medium truncate">
                    {pet.breed} • {pet.age}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-stone-100 dark:border-stone-800 text-xs font-display font-bold">
                  <span className="text-stone-500 text-[11px]">
                    <i className="fa-solid fa-location-dot text-[#F59E0B] mr-1"></i> {pet.distance} away
                  </span>
                  <span className="text-[#F59E0B] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View Details</span>
                    <i className="fa-solid fa-arrow-right text-[9px]"></i>
                  </span>
                </div>
              </div>
            </ScrollFade>
          ))}
        </div>
      </section>

      {/* SECTION 4: HAPPY CUSTOMERS / TESTIMONIALS — INFINITE MARQUEE */}
      <section className="min-h-[55vh] flex flex-col justify-center space-y-8 py-10 overflow-hidden">
        <ScrollFade>
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF9C3] dark:bg-stone-800 px-4 py-1 text-xs font-display font-bold text-[#F59E0B]">
              <i className="fa-solid fa-star text-xs"></i>
              <span>HAPPY ADOPTERS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-stone-900 dark:text-white">
              Loved Companions & Happy Families
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 font-body font-medium">
              Real stories from adopters who found their forever friends at Furrytale Haven.
            </p>
          </div>
        </ScrollFade>

        {/* Marquee — cards scroll right-to-left infinitely */}
        <div className="relative w-full overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#FFFBEB] dark:from-stone-950 to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#FFFBEB] dark:from-stone-950 to-transparent pointer-events-none"></div>
          <div className="marquee-track gap-5">
            {[...testimonials, ...testimonials].map((t, idx) => (
              <div key={idx} className="w-80 shrink-0 bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm rounded-3xl p-6 space-y-4 shadow-sm border-0 flex flex-col justify-between mx-2.5">
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#F59E0B] text-xs">
                    {[...Array(t.rating)].map((_, i) => (<i key={i} className="fa-solid fa-star"></i>))}
                  </div>
                  <p className="text-xs text-stone-700 dark:text-stone-300 font-body font-medium italic leading-relaxed">"{t.quote}"</p>
                </div>
                <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover border-2 border-[#F59E0B] shrink-0" />
                  <div>
                    <h3 className="font-display font-extrabold text-sm text-stone-900 dark:text-white">{t.name}</h3>
                    <p className="font-body text-[11px] text-[#F59E0B] font-bold">{t.adopted}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: COMBINED CONTACT & COPYRIGHT FOOTER */}
      <section className="py-10">
        <ScrollFade>
          <div className="bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm rounded-[40px] p-8 sm:p-10 shadow-sm border-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-8">
              {/* Brand */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B] text-white shadow-xs">
                    <i className="fa-solid fa-paw text-sm"></i>
                  </div>
                  <span className="font-display font-extrabold text-xl text-stone-900 dark:text-white">Furrytale Haven</span>
                </div>
                <p className="text-xs text-stone-500 dark:text-stone-400 font-body font-medium leading-relaxed">
                  Rescuing, nurturing, and matching domestic and mythic pets with loving forever homes.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  {["fa-brands fa-instagram", "fa-brands fa-facebook-f", "fa-brands fa-x-twitter"].map((icon) => (
                    <a key={icon} href="#" className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FEF9C3] dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-[#F59E0B] hover:text-white transition">
                      <i className={`${icon} text-xs`}></i>
                    </a>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="space-y-2 font-display text-xs">
                <h3 className="font-extrabold text-sm text-stone-900 dark:text-white uppercase tracking-wider mb-3">Sanctuary Base</h3>
                <p className="flex items-center gap-2 text-stone-500 dark:text-stone-400">
                  <i className="fa-solid fa-location-dot text-[#F59E0B] w-3"></i> 104 Emerald Foothills Way, Sanctuary Valley
                </p>
                <p className="flex items-center gap-2 text-stone-500 dark:text-stone-400">
                  <i className="fa-solid fa-phone text-[#F59E0B] w-3"></i> +1 (555) 019-FURRY
                </p>
                <p className="flex items-center gap-2 text-stone-500 dark:text-stone-400">
                  <i className="fa-solid fa-envelope text-[#F59E0B] w-3"></i> adopt@furrytalehaven.org
                </p>
                <p className="flex items-center gap-2 text-stone-500 dark:text-stone-400">
                  <i className="fa-solid fa-clock text-[#F59E0B] w-3"></i> Mon–Sun, 9:00 AM – 6:00 PM
                </p>
              </div>

              {/* Quick CTA */}
              <div className="space-y-4">
                <h3 className="font-display font-extrabold text-sm text-stone-900 dark:text-white uppercase tracking-wider">Find a Companion</h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 font-body font-medium leading-relaxed">
                  Ready to open your heart and home to a sanctuary pet?
                </p>
                <button
                  type="button"
                  onClick={onExplorePets}
                  className="bg-[#F59E0B] text-white px-5 py-2.5 rounded-xl font-display text-xs font-extrabold hover:bg-amber-600 transition shadow-xs flex items-center gap-2"
                >
                  <i className="fa-solid fa-paw text-xs"></i>
                  <span>Browse All 50 Pets</span>
                </button>
              </div>
            </div>

            {/* Copyright strip */}
            <div className="border-t border-stone-100 dark:border-stone-800 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 font-display text-[11px] text-stone-400 font-semibold">
              <span>&copy; {new Date().getFullYear()} Furrytale Pet Sanctuary. All rights reserved.</span>
              <span className="flex items-center gap-1">
                <i className="fa-solid fa-heart text-[#F59E0B] text-[9px]"></i> Built with love for all companions
              </span>
            </div>
          </div>
        </ScrollFade>
      </section>
    </div>
  );
}
