import React from "react";
import { ScrollFade } from "../components/ScrollFade";

export function AboutUsPage({ onExplorePets }) {
  const caretakers = [
    {
      name: "Marcus Vance",
      role: "Lead Caretaker & Founder",
      spec: "Canine Rehabilitation & Care",
      quote: "Every pet leaves a trail of pure joy and unconditional love.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
    },
    {
      name: "Dr. Elena Rostova",
      role: "Veterinary Specialist",
      spec: "Mythic Companion Biology",
      quote: "Treating a Phoenix requires a gentle touch and equal parts magic.",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300",
    },
    {
      name: "Julian Thorne",
      role: "Behavioral Specialist",
      spec: "Feline & Small Pets Temperament",
      quote: "Building trust with a rescue pet is the sweetest feeling in the world.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    },
  ];

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      {/* Page Header */}
      <ScrollFade>
        <div className="space-y-3 text-center sm:text-left rounded-[32px] bg-[#FEF9C3] dark:bg-stone-900 p-8 shadow-sm border-0">
          <div className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-stone-800 px-4 py-1 text-xs font-display font-bold text-[#F59E0B] shadow-xs">
            <i className="fa-solid fa-user-group text-xs"></i>
            <span>MEET OUR GUARDIANS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-stone-900 dark:text-white">
            Sanctuary Caretakers
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-300 max-w-2xl font-body font-medium leading-relaxed">
            Our team of passionate veterinarians, animal behaviorists, and mythic naturalists ensure round-the-clock love and care for all 50 sanctuary companions.
          </p>
        </div>
      </ScrollFade>

      {/* Sanctuary Key Metrics */}
      <ScrollFade>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-stone-900 p-5 rounded-3xl text-center shadow-xs border-0">
            <span className="block font-display font-extrabold text-3xl text-[#F59E0B]">420+</span>
            <span className="font-display text-xs text-stone-500 font-bold uppercase">Pets Adopted</span>
          </div>
          <div className="bg-white dark:bg-stone-900 p-5 rounded-3xl text-center shadow-xs border-0">
            <span className="block font-display font-extrabold text-3xl text-stone-900 dark:text-white">50</span>
            <span className="font-display text-xs text-stone-500 font-bold uppercase">Active Residents</span>
          </div>
          <div className="bg-white dark:bg-stone-900 p-5 rounded-3xl text-center shadow-xs border-0">
            <span className="block font-display font-extrabold text-3xl text-[#F59E0B]">10</span>
            <span className="font-display text-xs text-stone-500 font-bold uppercase">Mythic Species</span>
          </div>
          <div className="bg-white dark:bg-stone-900 p-5 rounded-3xl text-center shadow-xs border-0">
            <span className="block font-display font-extrabold text-3xl text-stone-900 dark:text-white">100%</span>
            <span className="font-display text-xs text-stone-500 font-bold uppercase">Loved & Healthy</span>
          </div>
        </div>
      </ScrollFade>

      {/* Caretakers Profiles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {caretakers.map((c, i) => (
          <ScrollFade key={c.name} delayMs={i * 100}>
            <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 space-y-4 shadow-xs border-0">
              <div className="flex items-center gap-4">
                <img
                  src={c.avatar}
                  alt={c.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#F59E0B] shadow-xs"
                />
                <div>
                  <h3 className="font-display font-extrabold text-base text-stone-900 dark:text-white">{c.name}</h3>
                  <p className="font-body text-xs text-[#F59E0B] font-bold">{c.role}</p>
                </div>
              </div>

              <div className="border-t border-stone-100 dark:border-stone-800 pt-3">
                <span className="font-display text-[10px] text-stone-400 font-bold uppercase block">Specialty</span>
                <span className="font-body text-xs font-semibold text-stone-800 dark:text-stone-200">{c.spec}</span>
              </div>

              <p className="text-xs italic text-stone-600 dark:text-stone-300 font-body bg-[#FEF9C3] dark:bg-stone-800/60 p-3.5 rounded-2xl">
                "{c.quote}"
              </p>
            </div>
          </ScrollFade>
        ))}
      </div>

      {/* Location / Sanctuary Base */}
      <ScrollFade>
        <div className="bg-white dark:bg-stone-900 rounded-[32px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs border-0">
          <div className="space-y-2 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 font-display text-xs text-[#F59E0B] font-bold">
              <i className="fa-solid fa-location-dot text-xs"></i>
              <span>SANCTUARY GROUNDS</span>
            </div>
            <h3 className="font-display font-extrabold text-xl text-stone-900 dark:text-white">Visiting Furrytale Haven</h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 max-w-lg font-body font-medium">
              Nestled in the sunny foothills of Emerald Valley. Visitors welcome by appointment for friendly adoption viewings and pet meet-and-greets!
            </p>
          </div>

          <button
            type="button"
            onClick={onExplorePets}
            className="shrink-0 bg-[#F59E0B] text-white px-6 py-3 rounded-full font-display text-xs font-extrabold hover:bg-amber-600 transition shadow-md flex items-center gap-1.5"
          >
            <i className="fa-solid fa-paw text-xs"></i>
            <span>Explore All Pets</span>
          </button>
        </div>
      </ScrollFade>
    </div>
  );
}
