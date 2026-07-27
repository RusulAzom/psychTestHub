import React from "react";
import Image from "next/image";
import Link from "next/link";
import { translations } from "@/data/translations";

export const Footer: React.FC = () => {
  const t = translations.en.footerSec;

  return (
    <footer className="w-full bg-[#070B16] border-t border-white/10 mt-auto pt-12 pb-24 md:pb-12 text-[#94A3B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-10 border-b border-white/10">
          
          {/* Logo & Mission Statement (Takes up 4 cols) */}
          <div className="col-span-1 md:col-span-4 flex flex-col items-start gap-5">
            <Link href="/" className="flex items-center gap-2.5 group focus:outline-none">
              <div className="relative w-10 h-10 rounded-2xl overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.3)] group-hover:shadow-[0_8px_20px_rgba(139,92,246,0.3)] group-hover:scale-105 transition-all duration-300">
                <Image
                  src="/logo.jpg"
                  alt="PsychTestHub Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                PsychTest<span className="text-gradient-primary">Hub</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#94A3B8] font-medium max-w-xs">
              {t.mission}
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-3 mt-1">
              <Link href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-brand-purple hover:border-brand-purple/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group" aria-label="Reddit">
                <svg className="w-4 h-4 text-[#94A3B8] group-hover:text-brand-orange" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12.075a2.58 2.58 0 00-2.584-2.583c-.647 0-1.232.242-1.696.634-1.598-1.08-3.76-1.76-6.161-1.844l1.036-4.66 3.273.707A1.848 1.848 0 0017.6 4.68a1.848 1.848 0 10-3.696-.024l-3.672-.794a.396.396 0 00-.472.304l-1.165 5.226c-2.454.065-4.665.742-6.292 1.838a2.544 2.544 0 00-1.708-.648A2.58 2.58 0 000 12.075c0 1.01.586 1.879 1.437 2.306-.036.253-.054.512-.054.77 0 3.348 4.284 6.088 9.605 6.088s9.605-2.74 9.605-6.088c0-.258-.018-.517-.054-.77A2.604 2.604 0 0022 12.075z" />
                </svg>
              </Link>
              <Link href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-brand-purple hover:border-brand-purple/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group" aria-label="Pinterest">
                <svg className="w-4 h-4 text-[#94A3B8] group-hover:text-brand-pink" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.654 2.568-.992 3.995-.284 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                </svg>
              </Link>
              <Link href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-brand-purple hover:border-brand-purple/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group" aria-label="TikTok">
                <svg className="w-4 h-4 text-[#94A3B8] group-hover:text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Links Columns (Takes up 8 cols, divided into 3 equal sub-columns) */}
          <div className="col-span-1 md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
            {/* Column 1: Tests */}
            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-white text-sm tracking-wide uppercase">
                {t.columns.tests.title}
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm font-semibold">
                {t.columns.tests.links.map((link, idx) => (
                  <li key={idx}>
                    <Link href={link.href} className="text-[#94A3B8] hover:text-brand-cyan transition-colors duration-200 hover:translate-x-0.5 inline-block">
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Platform */}
            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-white text-sm tracking-wide uppercase">
                {t.columns.company.title}
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm font-semibold">
                {t.columns.company.links.map((link, idx) => (
                  <li key={idx}>
                    <Link href={link.href} className="text-[#94A3B8] hover:text-brand-cyan transition-colors duration-200 hover:translate-x-0.5 inline-block">
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Legal */}
            <div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
              <h3 className="font-bold text-white text-sm tracking-wide uppercase">
                {t.columns.legal.title}
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm font-semibold">
                {t.columns.legal.links.map((link, idx) => (
                  <li key={idx}>
                    <Link href={link.href} className="text-[#94A3B8] hover:text-brand-cyan transition-colors duration-200 hover:translate-x-0.5 inline-block">
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Medical Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col gap-6 items-center text-center">
          {/* Prominent Medical Disclaimer Box */}
          <div className="max-w-3xl bg-brand-amber-light/10 border border-brand-amber/20 rounded-2xl px-5 py-4 text-xs sm:text-sm text-brand-amber leading-relaxed font-medium flex gap-3 text-left hover:bg-brand-amber-light/20 transition-colors duration-200">
            <div className="w-8 h-8 rounded-xl bg-brand-amber-light flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-brand-amber" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <strong className="font-bold text-brand-amber">Medical Disclaimer:</strong> {t.disclaimer}
            </div>
          </div>
          
          <div className="text-xs text-[#94A3B8] font-bold tracking-wider">
            {t.rights}
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;