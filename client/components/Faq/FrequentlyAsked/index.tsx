"use client";

import { useState } from "react";
import clsx from "clsx";

const categories = ["General", "Services", "Support", "Work", "Community", "Contact"];

const faqs = {
  Work: [
    {
      question: "How are staff trained?",
      answer: "Our staff undergo structured training programs designed to ensure competency and safety in all care-related tasks."
    },
    {
      question: "How do you ensure quality and safety?",
      answer:
        "We ensure quality and safety through clear standards, trained teams, and continuous monitoring to deliver consistent, reliable care."
    }
  ],
  General: [],
  Services: [],
  Support: [],
  Community: [],
  Contact: []
};

export default function FrequentlyAsked() {
    const [activeCategory, setActiveCategory] = useState("Work");
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    return (


    <main className="min-h-screen bg-gradient-to-b from-[#A89DF8] to-[#B9A8FF] px-6 md:px-20 py-16">
      {/* Title */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-white">
        Frequently Asked<br />Questions
      </h1>

      {/* Category Buttons */}
      <div className="flex flex-wrap gap-4 mt-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setOpenIndex(null);
            }}
            className={clsx(
              "px-6 py-2 rounded-full border-2 border-[#2D3559] font-semibold transition",
              activeCategory === cat
                ? "bg-[#2D3559] text-white"
                : "text-[#2D3559] bg-transparent hover:bg-[#2D3559]/10"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* FAQ List */}
      <section className="mt-10 space-y-4">
        {(faqs[activeCategory] ?? []).length === 0 && (
          <p className="text-[#2D3559] text-lg italic">No questions available in this category.</p>
        )}

        {(faqs[activeCategory] ?? []).map((item, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div key={idx} className="bg-white/30 backdrop-blur border border-white/40 rounded-md">
              {/* Question Button */}
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex justify-between items-center p-5 text-left text-xl font-semibold text-[#2D3559]"
              >
                {item.question}
                <span className="text-3xl font-light">{isOpen ? "−" : "+"}</span>
              </button>

              {/* Answer */}
              {isOpen && (
                <div className="p-5 pt-0 text-[#2D3559] text-lg">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </main>


    )
}