/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { Navbar } from "./components/Navbar";
import { Home } from "./components/Home";
import { Section } from "./components/SectionBlock";
import { About } from "./components/About";
import { Testimonials } from "./components/Testimonials";
import { Calendar } from "./components/Calendar";
import { OnlineStore } from "./components/OnlineStore";
import { Timeline } from "./components/Timeline";
import { DigitalMuseum } from "./components/DigitalMuseum";
import { MediaGallery } from "./components/MediaGallery";
import { Contact } from "./components/Contact";
import { siteConfig } from "./siteConfig";
import { Linkedin, Twitter, Music, Disc } from "lucide-react";
import { WhatsAppChatbot } from "./components/WhatsAppChatbot";

export default function App() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] selection:bg-[#C4A484]/30 selection:text-[#C4A484] flex flex-col font-sans">
        {/* Navigation bar is persistent across all views */}
        <Navbar />

        {/* Content Area with Top Padding to prevent Navbar overlap on sub-pages */}
        <main className="flex-grow">
          <Routes>
            {/* Home Portal */}
            <Route path="/" element={<Home />} />

            {/* Individual Sub-pages */}
            <Route 
              path="/about" 
              element={
                <div className="pt-20 md:pt-24 animate-fade-in">
                  <About />
                </div>
              } 
            />

            <Route 
              path="/studio" 
              element={
                <div className="pt-20 md:pt-24 animate-fade-in">
                  <Section data={siteConfig.sections.find(s => s.id === "studio")!} index={0} />
                </div>
              } 
            />

            <Route 
              path="/research" 
              element={
                <div className="pt-20 md:pt-24 animate-fade-in">
                  <Section data={siteConfig.sections.find(s => s.id === "research")!} index={1} />
                </div>
              } 
            />

            <Route 
              path="/project" 
              element={
                <div className="pt-20 md:pt-24 animate-fade-in">
                  <Section data={siteConfig.sections.find(s => s.id === "project")!} index={2} />
                </div>
              } 
            />

            <Route 
              path="/schedule" 
              element={
                <div className="pt-20 md:pt-24 animate-fade-in">
                  <Calendar />
                </div>
              } 
            />

            <Route 
              path="/store" 
              element={
                <div className="pt-20 md:pt-24 animate-fade-in">
                  <OnlineStore />
                </div>
              } 
            />

            <Route 
              path="/timeline" 
              element={
                <div className="pt-20 md:pt-24 animate-fade-in">
                  <Timeline />
                </div>
              } 
            />

            <Route 
              path="/museum" 
              element={
                <div className="pt-20 md:pt-24 animate-fade-in">
                  <DigitalMuseum />
                </div>
              } 
            />

            <Route 
              path="/gallery" 
              element={
                <div className="pt-20 md:pt-24 animate-fade-in">
                  <MediaGallery />
                </div>
              } 
            />

            <Route 
              path="/testimonials" 
              element={
                <div className="pt-20 md:pt-24 animate-fade-in">
                  <Testimonials />
                </div>
              } 
            />

            <Route 
              path="/contact" 
              element={
                <div className="pt-20 md:pt-24 animate-fade-in">
                  <Contact />
                </div>
              } 
            />

            {/* Fallback Catch-all -> Home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <footer className="mt-16 border-t border-[#222] bg-[#0A0A0A] pt-12 pb-16 px-8 max-w-7xl mx-auto w-full">
          {/* Interactive Newsletter Signup Block */}
          <div className="border-b border-[#222] pb-10 mb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#C4A484] font-bold block mb-2">Sonic & Academic Dispatch</span>
                <h3 className="font-serif text-xl md:text-2xl text-[#E5E5E5] tracking-tight mb-2">
                  Subscribe for Curatorial Updates
                </h3>
                <p className="text-xs text-[#666] leading-relaxed max-w-md normal-case tracking-normal">
                  Receive quarterly monographs, performance alerts, and early notifications regarding Dr. Bakare's latest compositions, research publications, and interactive projects.
                </p>
              </div>
              <div className="lg:col-span-6 w-full">
                {isSubscribed ? (
                  <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xs flex flex-col gap-1">
                    <span className="text-emerald-400 font-serif text-sm font-medium">Subscription Confirmed</span>
                    <span className="text-[11px] text-[#888] font-mono lowercase normal-case tracking-normal">
                      You have been enrolled in the scholarly archive digest at <span className="text-white font-sans">{newsletterEmail}</span>.
                    </span>
                  </div>
                ) : (
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (newsletterEmail.trim()) {
                        setIsSubscribed(true);
                      }
                    }}
                    className="flex flex-col sm:flex-row gap-3 w-full"
                  >
                    <input
                      type="email"
                      required
                      placeholder="Enter academic or personal email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="flex-1 bg-black border border-[#222] px-4 py-3 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484] rounded-xs"
                    />
                    <button
                      type="submit"
                      className="bg-[#C4A484] hover:bg-[#D5B595] text-[#0A0A0A] font-mono text-[10px] uppercase tracking-widest px-6 py-3 font-bold transition-all rounded-xs cursor-pointer whitespace-nowrap"
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-8 text-[11px] text-[#444] uppercase tracking-[0.2em]">
            
            {/* Left Column: Legacy & Base */}
            <div className="flex flex-col gap-2.5">
              <h4 className="font-serif text-xs text-[#E5E5E5] normal-case tracking-wider font-semibold">Dr. Micheal Bakare</h4>
              <p className="leading-relaxed text-[10px] lowercase first-letter:uppercase">Composer, pianist, conductor & director, ethnomusicologist.</p>
              <span className="text-[9px] mt-1 text-[#C4A484] font-mono tracking-widest">Heritage Foundation • Abuja • London • Berlin</span>
            </div>

            {/* Center Column: Social Media & Music Integrations */}
            <div className="flex flex-col items-center md:items-center gap-3">
              <span className="text-[10px] text-[#C4A484] font-mono tracking-[0.25em] font-bold">Sonic & Social Portals</span>
              <div className="flex items-center gap-3.5">
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2.5 border border-[#222] hover:border-[#C4A484]/40 hover:text-[#E5E5E5] bg-[#111] hover:bg-[#C4A484]/5 rounded-xs transition-all duration-300 group"
                  title="LinkedIn — Academic Profile"
                >
                  <Linkedin className="w-4 h-4 text-[#777] group-hover:text-[#C4A484] transition-colors" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2.5 border border-[#222] hover:border-[#C4A484]/40 hover:text-[#E5E5E5] bg-[#111] hover:bg-[#C4A484]/5 rounded-xs transition-all duration-300 group"
                  title="Twitter / X — Research Updates"
                >
                  <Twitter className="w-4 h-4 text-[#777] group-hover:text-[#C4A484] transition-colors" />
                </a>
                <a 
                  href="https://soundcloud.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2.5 border border-[#222] hover:border-[#C4A484]/40 hover:text-[#E5E5E5] bg-[#111] hover:bg-[#C4A484]/5 rounded-xs transition-all duration-300 group"
                  title="SoundCloud — Choral & Ensemble Works"
                >
                  <Music className="w-4 h-4 text-[#777] group-hover:text-[#C4A484] transition-colors" />
                </a>
                <a 
                  href="https://spotify.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2.5 border border-[#222] hover:border-[#C4A484]/40 hover:text-[#E5E5E5] bg-[#111] hover:bg-[#C4A484]/5 rounded-xs transition-all duration-300 group"
                  title="Spotify — Piano Monographs"
                >
                  <Disc className="w-4 h-4 text-[#777] group-hover:text-[#C4A484] transition-colors animate-spin" style={{ animationDuration: "12s" }} />
                </a>
              </div>
              <span className="text-[8px] font-mono text-[#555] tracking-wider uppercase">Click to view verified artist profiles</span>
            </div>

            {/* Right Column: Archives & Access */}
            <div className="flex flex-col items-start md:items-end gap-3 md:text-right">
              <h4 className="text-[10px] text-[#888] font-mono tracking-widest font-semibold">Decolonized Archives</h4>
              <p className="text-[10px] lowercase first-letter:uppercase text-[#666] leading-relaxed">Access the comprehensive online repository of West African musical scholarship.</p>
              <Link to="/museum" className="text-[#C4A484] hover:text-[#E5E5E5] text-[10px] tracking-widest font-bold transition-all hover:translate-x-1 duration-300 inline-block">Enter Full Archive ➔</Link>
            </div>

          </div>

          <div className="border-t border-[#1a1a1a] pt-6 flex flex-col md:flex-row justify-between items-center text-[9px] text-[#3a3a3a] uppercase tracking-[0.2em] gap-3">
            <p>© {new Date().getFullYear()} Dr. Micheal Bakare Heritage Foundation. All Rights Reserved.</p>
            <p className="font-mono">Catalogued with strict preservation protocols</p>
          </div>
        </footer>
        <WhatsAppChatbot />
      </div>
    </BrowserRouter>
  );
}
