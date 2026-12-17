import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Brain,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Wrench,
} from 'lucide-react';
import { portfolioData, type TechCategoryId, type TechItem } from '../data/portfolioData';
import { filterTechStack } from '../utils/portfolioLogic';

function getTechIcon(item: TechItem) {
  switch (item.id) {
    case 'python':
    case 'c-lang':
    case 'cpp':
      return FileCode2;
    case 'ai':
    case 'ml':
      return Brain;
    case 'data-analysis':
      return Database;
    case 'cv':
      return Cpu;
    case 'html':
    case 'css':
      return Layers;
    case 'git':
    case 'github':
      return GitBranch;
    case 'vscode':
      return Code2;
    default:
      return Wrench;
  }
}

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<TechCategoryId>('all');
  const prefersReducedMotion = useReducedMotion();

  const visibleItems = filterTechStack(portfolioData.techStack.items, activeCategory);

  return (
    <section
      id="tech-stack"
      className="scroll-mt-20 bg-[#E6DCCB]/65 border-b border-[#0F3F2B]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#0F3F2B]/15 pb-8">
          <div className="lg:col-span-8 space-y-3">
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#0F3F2B]/65">
              <span className="text-[#E83B2B] font-medium">02</span> · Tech Stack
            </p>
            <h2 className="font-editorial font-semibold text-[clamp(2.6rem,4.8vw,4.4rem)] leading-[0.96] tracking-[-0.02em] text-[#0F3F2B] text-balance">
              My Tools. My Technologies.{' '}
              <span className="italic font-medium text-[#E83B2B]">My Learning.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#0F3F2B]/60">
              Curated Collection · {String(visibleItems.length).padStart(2, '0')} Items
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="flex flex-wrap items-center gap-2 sm:gap-3"
        >
          {portfolioData.techStack.categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors border whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0F3F2B] border-[#0F3F2B] text-[#EFE7DA]'
                    : 'bg-[#EFE7DA] border-[#0F3F2B]/20 text-[#0F3F2B]/75 hover:border-[#E83B2B] hover:text-[#0F3F2B]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Curated Editorial Typography Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#0F3F2B]/15 border border-[#0F3F2B]/15">
          {visibleItems.map((item, idx) => {
            const Icon = getTechIcon(item);
            const indexNumber = String(idx + 1).padStart(2, '0');
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.025, 0.2) }}
                className="group relative bg-[#EFE7DA] hover:bg-[#F6F0E6] p-6 sm:p-7 flex flex-col justify-between gap-8 transition-colors duration-200 min-h-[190px]"
              >
                {/* Top Vermillion Hover Rule */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-[#E83B2B] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />

                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#0F3F2B]/45 group-hover:text-[#E83B2B] transition-colors tabular-nums">
                    {indexNumber}
                  </span>
                  <div className="w-9 h-9 border border-[#0F3F2B]/15 group-hover:border-[#E83B2B]/50 flex items-center justify-center transition-colors">
                    <Icon
                      className="w-4 h-4 text-[#0F3F2B]/70 group-hover:text-[#E83B2B] transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#0F3F2B]/55 mb-1.5">
                    {item.categoryLabel}
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-[27px] font-semibold leading-tight text-[#0F3F2B]">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#0F3F2B]/75 mt-2 leading-relaxed">
                    {item.focusNote}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
