import React from "react";
import { ScrollFade } from "../components/ScrollFade";

export function StoryPage({ onExplorePets }) {
  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      {/* Header Banner */}
      <ScrollFade>
        <div className="relative overflow-hidden rounded-[32px] bg-[#FEF9C3] dark:bg-stone-900 p-8 sm:p-12 shadow-sm border-0">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-stone-800 px-4 py-1 text-xs font-display font-bold text-[#F59E0B] shadow-xs">
              <i className="fa-solid fa-heart text-xs"></i>
              <span>OUR STORY</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-stone-900 dark:text-white leading-tight">
              A Haven Built on <br />
              <span className="text-[#F59E0B]">Unconditional Love & Joy</span>
            </h1>
            <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed font-body font-medium">
              Furrytale began as a modest sanctuary for abandoned domestic pets and evolved into a magical haven where real rescue companions share peaceful grounds with whimsical legendary creatures.
            </p>
          </div>
        </div>
      </ScrollFade>

      {/* Story Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ScrollFade delayMs={100}>
          <div className="bg-white dark:bg-stone-900 border-0 p-6 rounded-3xl space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-[#FEF9C3] text-[#F59E0B] flex items-center justify-center font-display font-extrabold text-base">
              01
            </div>
            <h3 className="font-display font-extrabold text-lg text-stone-900 dark:text-white">Domestic Pet Sanctuary</h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed font-body font-medium">
              Rescuing everyday dogs, cats, and small pets from harsh conditions. Every animal receives top medical care, love, and a happy rehabilitation environment.
            </p>
          </div>
        </ScrollFade>

        <ScrollFade delayMs={200}>
          <div className="bg-white dark:bg-stone-900 border-0 p-6 rounded-3xl space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-[#FEF9C3] text-[#F59E0B] flex items-center justify-center font-display font-extrabold text-base">
              02
            </div>
            <h3 className="font-display font-extrabold text-lg text-stone-900 dark:text-white">The Mythic Haven</h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed font-body font-medium">
              Legendary companions—from celestial foxes to phoenix chicks—were discovered between realm shifts. Our sanctuary provides enchanted habitats tailored to their mythical needs.
            </p>
          </div>
        </ScrollFade>

        <ScrollFade delayMs={300}>
          <div className="bg-white dark:bg-stone-900 border-0 p-6 rounded-3xl space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-[#FEF9C3] text-[#F59E0B] flex items-center justify-center font-display font-extrabold text-base">
              03
            </div>
            <h3 className="font-display font-extrabold text-lg text-stone-900 dark:text-white">The Caretaker Pledge</h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed font-body font-medium">
              We believe every pet deserves a warm home and a loving family. Adoptees receive complete medical logs and lifelong sanctuary support.
            </p>
          </div>
        </ScrollFade>
      </div>

      {/* Call to Action */}
      <ScrollFade>
        <div className="bg-white dark:bg-stone-900 border-0 p-8 rounded-[32px] text-center space-y-4 shadow-xs">
          <h2 className="font-display font-extrabold text-2xl text-stone-900 dark:text-white">Ready to meet your new best friend?</h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto font-body font-medium">
            Explore our 50 active sanctuary entries and discover your ideal cute companion today.
          </p>
          <button
            type="button"
            onClick={onExplorePets}
            className="inline-flex items-center gap-2 bg-[#F59E0B] text-white px-8 py-3 rounded-full font-display text-xs font-extrabold tracking-wider hover:bg-amber-600 transition shadow-md"
          >
            <i className="fa-solid fa-paw text-xs"></i>
            <span>Browse All Sanctuary Pets</span>
          </button>
        </div>
      </ScrollFade>
    </div>
  );
}
