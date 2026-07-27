"use client";

import React, { useState } from "react";

interface AccordionItemProps {
  question: string;
  answer: string;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0 py-3 sm:py-4 transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left font-bold text-gray-800 hover:text-brand-purple py-2 sm:py-3 focus:outline-none group gap-4"
      >
        <span className="text-sm sm:text-base lg:text-lg pr-2 leading-relaxed group-hover:text-brand-purple transition-colors duration-200">{question}</span>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
          isOpen 
            ? "bg-brand-teal text-white rotate-180" 
            : "bg-brand-purple-light text-brand-purple group-hover:bg-brand-teal group-hover:text-white"
        }`}>
          <svg
            className="w-4 h-4 transform transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100 pb-3 sm:pb-4" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-gray-500 leading-relaxed text-sm sm:text-base pr-4 lg:pr-12 font-medium">
          {answer}
        </p>
      </div>
    </div>
  );
};

interface AccordionProps {
  items: { q: string; a: string }[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  return (
    <div className="bg-white rounded-3xl border border-gray-100/80 shadow-[0_8px_30px_rgb(0,0,0,0.03)] px-5 sm:px-8 py-1 sm:py-2">
      {items.map((item, index) => (
        <AccordionItem key={index} question={item.q} answer={item.a} />
      ))}
    </div>
  );
};

export default Accordion;