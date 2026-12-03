"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { translations } from "@/data/translations";

export const BottomNav: React.FC = () => {
  const t = translations.en.nav;
  const pathname = usePathname();

  const isActive = (href: string) =>
    href !== "#" && (pathname === href || pathname.startsWith(`${href}/`));

  const navItems = [
    { id: "home", label: t.home, href: "/", icon: (active: boolean) => (
      <svg className={`w-6 h-6 transition-all duration-200 ${active ? "text-brand-purple" : "text-gray-400"}`} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    )},
    { id: "tests", label: t.allTests, href: "/test", icon: (active: boolean) => (
      <svg className={`w-6 h-6 transition-all duration-200 ${active ? "text-brand-purple" : "text-gray-400"}`} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
      </svg>
    )},
    { id: "blog", label: t.articles, href: "/blog", icon: (active: boolean) => (
      <svg className={`w-6 h-6 transition-all duration-200 ${active ? "text-brand-purple" : "text-gray-400"}`} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
      </svg>
    )},
    { id: "about", label: t.about, href: "#", icon: (active: boolean) => (
      <svg className={`w-6 h-6 transition-all duration-200 ${active ? "text-brand-purple" : "text-gray-400"}`} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
      </svg>
    )}
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#070B16]/95 backdrop-blur-xl border-t border-white/10 shadow-[0_-5px_25px_rgba(0,0,0,0.3)] px-4 py-1.5 flex items-center justify-around h-[68px] safe-bottom">
      {navItems.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.id}
            href={item.href}
            className="flex flex-col items-center justify-center w-16 h-full relative focus:outline-none transition-all duration-300"
          >
            {/* Animated active indicator */}
            {active && (
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-6 h-[3px] rounded-full gradient-teal-cyan" />
            )}
            
            {/* Icon */}
            <div className={`transition-all duration-300 ${active ? "scale-110" : "scale-100"}`}>
              {item.icon(active)}
            </div>
            
            {/* Label */}
            <span className={`text-[10px] font-bold mt-0.5 tracking-wide transition-all duration-200 ${active ? "text-brand-cyan" : "text-[#94A3B8]"}`}>
              {item.label}
            </span>

            {/* Glow effect on active */}
            {active && (
              <div className="absolute inset-0 m-auto w-14 h-10 rounded-xl bg-brand-purple/20 -z-10 animate-fade-in" />
            )}
          </Link>
        );
      })}
    </div>
  );
};
export default BottomNav;