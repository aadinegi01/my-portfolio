import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData, type TechCategoryId } from '../data/portfolioData';
import { filterTechStack } from '../utils/portfolioLogic';

function TechMark({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 3c-2.8 0-4.5 1.1-4.5 3.2V8h5v1H6.5C4.5 9 3 10.6 3 12.8s1.2 4 3.2 4H8v-2.2c0-1.9 1.4-3.3 3.4-3.3h4.2c1.6 0 2.9-1.2 2.9-2.8V6.2C18.5 4.1 15.8 3 12 3Z" />
          <circle cx="9.8" cy="5.8" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'c-lang':
      return <span className="font-mono-tech text-xs font-bold">C</span>;
    case 'cpp':
      return <span className="font-mono-tech text-xs font-bold">C++</span>;
    case 'ai':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="2.8" />
          <circle cx="5.5" cy="7" r="1.5" />
          <circle cx="18.5" cy="7" r="1.5" />
          <circle cx="5.5" cy="17" r="1.5" />
          <circle cx="18.5" cy="17" r="1.5" />
          <path d="M7 8l3 2.5M17 8l-3 2.5M7 16l3-2.5M17 16l-3-2.5" />
        </svg>
      );
    case 'ml':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 17l5-5 4 3 7-8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="20" cy="7" r="1.6" fill="currentColor" />
        </svg>
      );
    case 'data-analysis':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M5 19V11M10 19V7M15 19v-5M20 19V5" strokeLinecap="round" />
        </svg>
      );
    case 'cv':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M2.5 12s3.5-5.5 9.5-5.5S21.5 12 21.5 12s-3.5 5.5-9.5 5.5S2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
    case 'html':
      return <span className="font-mono-tech text-[11px] font-bold">&lt;/&gt;</span>;
    case 'css':
      return <span className="font-mono-tech text-[11px] font-bold">#{}</span>;
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="7" cy="6" r="2" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="10" r="2" />
          <path d="M7 8v8M9 6h4a4 4 0 0 1 4 4" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M9 19c-4 1.2-4-2-6-2.5m12 4.5v-3.5c0-1 .3-1.8 1-2.2 3-.3 6-1.5 6-6.5A5 5 0 0 0 20.5 5.5 4.6 4.6 0 0 0 20 2s-1.2-.4-3.8 1.5a13.3 13.3 0 0 0-7.4 0C6.2 1.6 5 2 5 2a4.6 4.6 0 0 0-.5 3.5A5 5 0 0 0 3 9c0 5 3 6.2 6 6.5.6.4.9 1.2.9 2.2V21" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="m16 4 4 4-4 12-12-8L16 4Z" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function TechStack() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<TechCategoryId>('all');
  const filteredItems = filterTechStack(portfolioData.techStack.items, selectedCategory);

  return (
    <section
      id="tech-stack"
      className="scroll-mt-24 bg-[#FFFFFF] py-20 sm:py-28 border-t border-[#87CEEB]/35"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#247BA0] font-semibold">
              02 · Tech Stack
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.2rem,4.8vw,3.8rem)] leading-[0.98] tracking-[-0.03em] text-[#0B2239] text-balance">
              My tools. My technologies.
            </h2>
          </div>

          <p className="font-mono-tech text-xs text-[#247BA0] tracking-wide">
            Curated Stack · {filteredItems.length} Items
          </p>
        </div>

        {/* Category Filter Segmented Control */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#EAF7FF] border border-[#87CEEB]/50 shadow-[0_6px_22px_rgba(135,206,235,0.2)]"
        >
          {portfolioData.techStack.categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#247BA0] text-[#FFFFFF] shadow-[0_6px_18px_rgba(36,123,160,0.3)]'
                    : 'text-[#0B2239]/75 hover:text-[#247BA0] hover:bg-[#FFFFFF]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Crisp Pure White & Sky Blue Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.2) }}
              className="group bg-[#FFFFFF] hover:bg-gradient-to-br hover:from-[#FFFFFF] hover:to-[#EAF7FF] rounded-2xl border border-[#87CEEB]/45 hover:border-[#247BA0] p-6 shadow-[0_8px_24px_rgba(36,123,160,0.06)] hover:shadow-[0_18px_40px_rgba(135,206,235,0.32)] transition-all duration-200 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#EAF7FF] group-hover:bg-[#247BA0] text-[#247BA0] group-hover:text-[#FFFFFF] flex items-center justify-center transition-colors shadow-[0_4px_12px_rgba(135,206,235,0.2)]">
                  <TechMark id={item.id} />
                </div>
                <span className="font-mono-tech text-[11px] text-[#0B2239]/40 group-hover:text-[#247BA0] tabular-nums transition-colors">
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </span>
              </div>

              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#247BA0]/80">
                  {item.categoryLabel}
                </p>
                <h3 className="font-display font-bold text-lg text-[#0B2239] mt-1">
                  {item.name}
                </h3>
                <p className="text-sm text-[#0B2239]/75 leading-relaxed mt-1.5">
                  {item.focusNote}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
