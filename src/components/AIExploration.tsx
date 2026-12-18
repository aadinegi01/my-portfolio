import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData, type AITopic } from '../data/portfolioData';

export function AIExploration() {
  const prefersReducedMotion = useReducedMotion();
  const topics = portfolioData.aiExploration.topics;
  const [activeTopic, setActiveTopic] = useState<AITopic>(topics[0]);

  const edgePairs: Array<{ from: AITopic; to: AITopic; key: string }> = [];
  const seen = new Set<string>();
  topics.forEach((topic) => {
    topic.connections.forEach((targetId) => {
      const target = topics.find((t) => t.id === targetId);
      if (target) {
        const pairKey = [topic.id, target.id].sort().join('--');
        if (!seen.has(pairKey)) {
          seen.add(pairKey);
          edgePairs.push({ from: topic, to: target, key: pairKey });
        }
      }
    });
  });

  return (
    <section
      id="ai-ml"
      className="scroll-mt-24 bg-[#EFE7DA] py-16 sm:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="bg-[#0F3F2B] text-[#EFE7DA] rounded-3xl p-7 sm:p-12 shadow-[0_28px_70px_rgba(15,63,43,0.22)] border border-[#EFE7DA]/12 space-y-12">
          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#EFE7DA]/12">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#E83B2B]">
                03 · Beyond The Code
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,4.4vw,3.4rem)] leading-[0.98] tracking-[-0.03em] text-balance">
                Exploring Artificial Intelligence.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#EFE7DA]/80">
                {portfolioData.aiExploration.subtitle}
              </p>
            </div>
          </div>

          {/* Interactive Topology Canvas + Selectable Topic Rows */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center justify-between font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#EFE7DA]/70">
                <span>Neural Topology Explorer</span>
                <span className="text-[#E83B2B]">Area · {activeTopic.index}</span>
              </div>

              <div className="relative rounded-2xl border border-[#EFE7DA]/15 bg-[#0F3F2B] shadow-inner aspect-[16/11] w-full overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#EFE7DA]/[0.04]"
                />
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="xMidYMid meet"
                  className="relative z-10 w-full h-full"
                  role="img"
                  aria-label="Interactive diagram of AI and ML exploration domains"
                >
                  {edgePairs.map(({ from, to, key }) => {
                    const isConnected =
                      from.id === activeTopic.id || to.id === activeTopic.id;
                    return (
                      <line
                        key={key}
                        x1={from.nodeCoords.x}
                        y1={from.nodeCoords.y}
                        x2={to.nodeCoords.x}
                        y2={to.nodeCoords.y}
                        stroke={isConnected ? '#E83B2B' : 'rgba(239,231,218,0.18)'}
                        strokeWidth={isConnected ? 0.65 : 0.3}
                      />
                    );
                  })}

                  {topics.map((topic) => {
                    const isSelected = topic.id === activeTopic.id;
                    const isNeighbor = activeTopic.connections.includes(topic.id);

                    return (
                      <g
                        key={topic.id}
                        className="cursor-pointer"
                        onClick={() => setActiveTopic(topic)}
                      >
                        {isSelected && !prefersReducedMotion && (
                          <circle
                            cx={topic.nodeCoords.x}
                            cy={topic.nodeCoords.y}
                            r="6"
                            fill="#E83B2B"
                            opacity="0.24"
                          />
                        )}
                        <circle
                          cx={topic.nodeCoords.x}
                          cy={topic.nodeCoords.y}
                          r={isSelected ? 2.8 : isNeighbor ? 1.9 : 1.3}
                          fill={
                            isSelected
                              ? '#E83B2B'
                              : isNeighbor
                                ? '#EFE7DA'
                                : 'rgba(239,231,218,0.48)'
                          }
                        />
                        <text
                          x={topic.nodeCoords.x}
                          y={topic.nodeCoords.y - 4.8}
                          textAnchor="middle"
                          fill={
                            isSelected
                              ? '#EFE7DA'
                              : isNeighbor
                                ? 'rgba(239,231,218,0.88)'
                                : 'rgba(239,231,218,0.45)'
                          }
                          fontSize="3.2"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {topic.index}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <motion.div
                key={activeTopic.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-[#EFE7DA]/15 bg-[#EFE7DA]/[0.06] p-6"
              >
                <div className="flex items-center justify-between text-[10.5px] font-mono-tech tracking-[0.16em] uppercase">
                  <span className="text-[#E83B2B]">{activeTopic.focusTag}</span>
                  <span className="text-[#EFE7DA]/65">{activeTopic.index} / 06</span>
                </div>
                <h3 className="font-display font-bold text-2xl text-[#EFE7DA] mt-2">
                  {activeTopic.title}
                </h3>
                <p className="text-sm text-[#EFE7DA]/80 leading-relaxed mt-2">
                  {activeTopic.description}
                </p>
              </motion.div>
            </div>

            <div className="lg:col-span-6 divide-y divide-[#EFE7DA]/12">
              {topics.map((topic) => {
                const isSelected = topic.id === activeTopic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setActiveTopic(topic)}
                    onMouseEnter={() => setActiveTopic(topic)}
                    aria-pressed={isSelected}
                    className={`w-full text-left py-4 px-4 sm:px-5 rounded-xl transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                      isSelected ? 'bg-[#EFE7DA]/10' : 'hover:bg-[#EFE7DA]/[0.05]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`font-mono-tech text-xs pt-1 tabular-nums ${
                          isSelected ? 'text-[#E83B2B] font-semibold' : 'text-[#EFE7DA]/55'
                        }`}
                      >
                        {topic.index}
                      </span>
                      <div>
                        <h3 className="font-display font-semibold text-base sm:text-lg text-[#EFE7DA]">
                          {topic.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#EFE7DA]/70 mt-1 leading-relaxed">
                          {topic.description}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                        isSelected ? 'bg-[#E83B2B]' : 'bg-[#EFE7DA]/25'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
