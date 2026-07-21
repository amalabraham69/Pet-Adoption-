import React, { useState } from "react";
import { ScrollFade } from "../components/ScrollFade";

export function AdoptionGuidePage({ onExplorePets }) {
  const [openFaq, setOpenFaq] = useState(null);

  const steps = [
    {
      num: "01",
      title: "Browse & Match",
      icon: "fa-solid fa-magnifying-glass",
      desc: "Explore cutie profiles, traits, and compare specs in our pet sanctuary catalog.",
    },
    {
      num: "02",
      title: "Fill Application",
      icon: "fa-solid fa-clipboard-list",
      desc: "Submit a short adoption inquiry about your home environment and pet experience.",
    },
    {
      num: "03",
      title: "Caretaker Chat",
      icon: "fa-solid fa-comments",
      desc: "Chat with dedicated sanctuary caretakers for a 30-minute matching dialogue.",
    },
    {
      num: "04",
      title: "Welcome Home",
      icon: "fa-solid fa-house-chimney-heart",
      desc: "Receive complete medical logs, diet schedules, and welcome your new best friend!",
    },
  ];

  const faqs = [
    {
      q: "What is required to adopt a Mythic Tier pet?",
      a: "Mythic companions require specific habitat enclosures (e.g. flame-resistant bedding for Pyromancers or high-perch perches for Gryphons) and an initial caretaker orientation.",
    },
    {
      q: "Are domestic pets vaccinated and health-checked?",
      a: "Yes! Every animal receives a comprehensive veterinary screening, microchipping, and full vaccination history.",
    },
    {
      q: "What are the adoption fees?",
      a: "Adoption fees range from $50–$150 for domestic pets and non-monetary caretaker pledges for mythical species. All funds go directly back to sanctuary rescue efforts.",
    },
    {
      q: "Can I compare multiple pets before deciding?",
      a: "Absolutely! Use our integrated Compare tool (located in the header bar) to view side-by-side specs for up to 3 pets simultaneously.",
    },
  ];

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      {/* Header */}
      <ScrollFade>
        <div className="space-y-3 text-center sm:text-left rounded-[32px] bg-[#FEF9C3] dark:bg-stone-900 p-8 shadow-sm border-0">
          <div className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-stone-800 px-4 py-1 text-xs font-display font-bold text-[#F59E0B] shadow-xs">
            <i className="fa-solid fa-clipboard-check text-xs"></i>
            <span>ADOPTION GUIDE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-stone-900 dark:text-white">
            How Adoption Works
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-300 max-w-2xl font-body font-medium leading-relaxed">
            Our 4-step process ensures a happy and harmonious match between companion and adopter.
          </p>
        </div>
      </ScrollFade>

      {/* 4 Steps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <ScrollFade key={s.num} delayMs={i * 100}>
            <div className="bg-white dark:bg-stone-900 border-0 p-6 rounded-3xl space-y-3 h-full flex flex-col justify-between shadow-xs">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display font-extrabold text-3xl text-[#F59E0B]">{s.num}</span>
                  <i className={`${s.icon} text-lg text-stone-400`}></i>
                </div>
                <h3 className="font-display font-extrabold text-base text-stone-900 dark:text-white">{s.title}</h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed font-body font-medium">{s.desc}</p>
              </div>
              <div className="pt-2 text-[#F59E0B] flex items-center gap-1.5 font-display text-[11px] uppercase font-bold">
                <i className="fa-solid fa-circle-check text-xs"></i> Step Compliant
              </div>
            </div>
          </ScrollFade>
        ))}
      </div>

      {/* FAQs */}
      <ScrollFade>
        <div className="bg-white dark:bg-stone-900 rounded-[32px] p-6 sm:p-8 space-y-6 shadow-xs border-0">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-circle-question text-[#F59E0B] text-lg"></i>
            <h2 className="font-display font-extrabold text-xl text-stone-900 dark:text-white">Frequently Asked Questions</h2>
          </div>

          <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {faqs.map((faq, idx) => (
              <div key={idx} className="py-4 space-y-2">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-display font-bold text-sm text-stone-900 dark:text-white hover:text-[#F59E0B] transition"
                >
                  <span>{faq.q}</span>
                  <i className={`fa-solid ${openFaq === idx ? "fa-chevron-up text-[#F59E0B]" : "fa-chevron-down text-stone-400"} text-xs shrink-0`}></i>
                </button>
                {openFaq === idx && (
                  <p className="text-xs text-stone-600 dark:text-stone-300 font-body font-medium leading-relaxed pl-3 border-l-2 border-[#F59E0B] mt-2 bg-[#FEF9C3]/60 dark:bg-stone-800/50 p-3 rounded-r-xl">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </ScrollFade>

      {/* CTA */}
      <ScrollFade>
        <div className="bg-[#FEF9C3] dark:bg-stone-900 border-0 p-8 rounded-[32px] text-center space-y-4 shadow-xs">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F59E0B] text-white text-2xl shadow-xs">
            <i className="fa-solid fa-paw"></i>
          </div>
          <h2 className="font-display font-extrabold text-2xl text-stone-900 dark:text-white">Ready to find your companion?</h2>
          <button
            type="button"
            onClick={onExplorePets}
            className="bg-[#F59E0B] text-white px-8 py-3 rounded-full font-display text-xs font-extrabold tracking-wider hover:bg-amber-600 transition shadow-md flex items-center gap-1.5 mx-auto"
          >
            <i className="fa-solid fa-paw text-xs"></i>
            <span>Start Adoption Search</span>
          </button>
        </div>
      </ScrollFade>
    </div>
  );
}
