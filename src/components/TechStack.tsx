import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Brain,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Terminal,
  Wrench,
} from 'lucide-react';
import { portfolioData, type TechCategoryId, type TechItem } from '../data/portfolioData';
import { filterTechStack } from '../utils/portfolioLogic';

function getTechIcon(item: TechItem) {
  switch (item.id) {
    case 'python':
    case 'javascript':
    case 'js-web':
    case 'c-lang':
    case 'cpp':
      return FileCode2;
    case 'ai':
    case 'ml':
    case 'dl':
    case 'neural-networks':
      return Brain;
    case 'data-analysis':
      return Database;
    case 'nlp':
    case 'cv':
      return Cpu;
    case 'html':
    case 'css':
    case 'react':
      return Layers;
    case 'nodejs':
      return Globe;
    case 'git':
    case 'github':
      return GitBranch;
    case 'vscode':
      return Code2;
    case 'jupyter':
      return Terminal;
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
      className="scroll-mt-16 border-b border-[#242424] bg-[#0A0A0A]"
    >
      <div className="max-w-[1380px] mx-auto border-x border-[#242424]">
        {/* Section Header */}
        <div className="p-6 sm:p-10 lg:p-12 border-b border-[#242424]">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#A0A0A0] mb-4">
              <span className="text-[#E50935]">02</span> / TECH STACK
            </p>
            <h2 className="font-display text-[clamp(3.1rem,5.5vw,5.25rem)] leading-[0.9] tracking-[0.02em] text-white uppercase">
              {portfolioData.techStack.headingLines.map((line, idx) => (
                <span key={line} className="block">
                  {idx === 2 ? <span className="text-[#E50935]">{line}</span> : line}
                </span>
              ))}
            </h2>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="px-6 sm:px-10 lg:px-12 py-4 border-b border-[#242424] bg-[#050505] flex flex-wrap items-center gap-2"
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
                className={`px-4 py-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase transition-colors border whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#E50935] border-[#E50935] text-white'
                    : 'bg-[#0A0A0A] border-[#242424] text-[#A0A0A0] hover:border-[#656565] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Hairline Grid of Technologies */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#242424]">
          {visibleItems.map((item, idx) => {
            const Icon = getTechIcon(item);
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.2) }}
                className="group bg-[#050505] hover:bg-[#101010] p-6 flex flex-col justify-between gap-6 transition-colors min-h-[168px]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-9 h-9 border border-[#242424] group-hover:border-[#E50935]/70 bg-[#0A0A0A] flex items-center justify-center transition-colors">
                    <Icon
                      className="w-4 h-4 text-[#A0A0A0] group-hover:text-[#E50935] transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 bg-[#242424] group-hover:bg-[#E50935] transition-colors mt-1"
                  />
                </div>

                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#656565] mb-1">
                    {item.categoryLabel}
                  </p>
                  <h3 className="font-display text-2xl tracking-wide text-white uppercase">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#A0A0A0] mt-2 leading-relaxed">
                    {item.focusNote}
                  </p>

                  {typeof item.proficiency === 'number' && (
                    <div className="mt-4 pt-3 border-t border-[#242424]">
                      <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#A0A0A0] mb-1.5">
                        <span>CONFIRMED LEVEL</span>
                        <span className="tabular-nums">{item.proficiency}%</span>
                      </div>
                      <div className="h-[2px] w-full bg-[#242424]">
                        <div
                          className="h-full bg-[#E50935]"
                          style={{ width: `${Math.min(100, Math.max(0, item.proficiency))}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
