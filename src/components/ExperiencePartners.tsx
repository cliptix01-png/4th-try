import React from 'react';
import { EXPERIENCE_BUBBLES } from '../data/agencyData';
import { Github } from 'lucide-react';
import { motion } from 'motion/react';
import { soundFx } from '../utils/sound';

export const ExperiencePartners: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#05060A]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Headline */}
          <div className="lg:col-span-5">
            <div className="flex items-center space-x-2.5 mb-4">
              <span className="w-8 h-[2px] bg-gradient-to-r from-[#A018FF] to-[#20E6E6]" />
              <span className="text-xs font-semibold tracking-wider text-[#20E6E6] uppercase">
                Proven Track Record
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#F5F7FA] leading-tight mb-6">
              Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A018FF] via-[#4A6CFF] to-[#20E6E6] underline decoration-[#20E6E6]/40">creators.</span><br />
              <span className="text-[#9AA5B1]">Trusted by brands.</span>
            </h2>

            <p className="text-sm text-[#9AA5B1] leading-relaxed max-w-md">
              From rugby and racing to AI, music, finance, and lifestyle — Cliptix plugs your content into the niches where your audience already scrolls. We handle the editing, the clipper network, and the distribution, so you get organic reach without running your own in-house content team.
            </p>
          </div>

          {/* Right Column - Circular Partner Bubbles Cluster */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 max-w-xl mx-auto lg:ml-auto">
              {EXPERIENCE_BUBBLES.map((partner) => {
                const isGithub = partner.icon === 'github';

                return (
                  <motion.div
                    key={partner.id}
                    whileHover={{ scale: 1.05 }}
                    onMouseEnter={() => soundFx.playHover()}
                    className="aspect-square rounded-full bg-[#10131A] hover:bg-[#151B25] border border-[#1C2433] hover:border-[#4A6CFF]/60 p-4 flex flex-col items-center justify-center text-center transition-all duration-300 shadow-lg group relative hover:shadow-[0_0_25px_rgba(160,24,255,0.25)]"
                  >
                    {isGithub ? (
                      <Github className="w-8 h-8 text-[#F5F7FA] group-hover:text-[#20E6E6] transition-colors" />
                    ) : (
                      <span className="font-display font-bold text-sm sm:text-base text-[#F5F7FA] group-hover:text-[#20E6E6] transition-colors tracking-tight">
                        {partner.name}
                      </span>
                    )}

                    <span className="text-[10px] text-[#9AA5B1] group-hover:text-[#F5F7FA] mt-1 uppercase tracking-wider font-mono">
                      {partner.category}
                    </span>

                    {/* Subtle glow dot */}
                    <span className="absolute bottom-3 w-1.5 h-1.5 rounded-full bg-[#20E6E6] shadow-[0_0_8px_#20E6E6] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

