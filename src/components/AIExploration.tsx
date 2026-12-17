import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

export function AIExploration() {
  const [selectedId, setSelectedId] = useState<string>(
    portfolioData.aiExploration.topics[0].id,
  );
  const prefersReducedMotion = useReducedMotion();

  const topics = portfolioData.aiExploration.topics;
  const activeTopic =
    topics.find((topic) => topic.id === selectedId) ?? topics[0];

  const edgePairs: Array<{
    from: (typeof topics)[number];
    to: (typeof topics)[number];
    key: string;
  }> = [];
  const seenEdges = new Set<string>();

  for (const topic of topics) {
    for (const targetId of topic.connections) {
      const target = topics.find((t) => t.id === targetId);
      if (!target) continue;
      const key = [topic.id, target.id].sort().join('--');
      if (!seenEdges.has(key)) {
        seenEdges.add(key);
        edgePairs.push({ from: topic, to: target, key });
      }
    }
  }

  return (
    <section
      id="ai-ml"
      className="scroll-mt-20 bg-[#0F3F2B] text-[#EFE7DA] border-b border-[#EFE7DA]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#EFE7DA]/15 pb-8">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#EFE7DA]/70">
              <span className="text-[#E83B2B] font-medium">03</span> · Beyond The Code
            </p>
            <h2 className="font-editorial font-semibold text-[clamp(2.6rem,4.8vw,4.4rem)] leading-[0.96] tracking-[-0.02em] text-[#EFE7DA] text-balance">
              Exploring{' '}
              <span className="italic font-medium text-[#E83B2B]">
                Artificial Intelligence.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#EFE7DA]/80">
              {portfolioData.aiExploration.subtitle}
            </p>
          </div>
        </div>

        {/* Interactive Editorial Topology Map + Topic List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Interactive Neural Map Canvas */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#EFE7DA]/65">
              <span>Neural Topology Explorer</span>
              <span className="text-[#E83B2B]">Area · {activeTopic.index}</span>
            </div>

            <div className="relative border border-[#EFE7DA]/20 bg-[#09291c] aspect-[16/11] w-full overflow-hidden">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="xMidYMid meet"
                className="w-full h-full"
                role="img"
                aria-label="Interactive diagram of AI and ML exploration domains"
              >
                {/* Connecting Edges */}
                {edgePairs.map(({ from, to, key }) => {
                  const isConnectedToActive =
                    from.id === activeTopic.id || to.id === activeTopic.id;
                  return (
                    <line
                      key={key}
                      x1={from.nodeCoords.x}
                      y1={from.nodeCoords.y}
                      x2={to.nodeCoords.x}
                      y2={to.nodeCoords.y}
                      stroke={isConnectedToActive ? '#E83B2B' : 'rgba(239,231,218,0.16)'}
                      strokeWidth={isConnectedToActive ? 0.6 : 0.3}
                      strokeOpacity={isConnectedToActive ? 0.95 : 0.85}
                    />
                  );
                })}

                {/* Nodes */}
                {topics.map((topic) => {
                  const isActive = topic.id === activeTopic.id;
                  const isNeighbor = activeTopic.connections.includes(topic.id);
                  return (
                    <g
                      key={topic.id}
                      onClick={() => setSelectedId(topic.id)}
                      className="cursor-pointer"
                    >
                      {isActive && !prefersReducedMotion && (
                        <circle
                          cx={topic.nodeCoords.x}
                          cy={topic.nodeCoords.y}
                          r="6.5"
                          fill="rgba(232, 59, 43, 0.22)"
                        />
                      )}
                      <circle
                        cx={topic.nodeCoords.x}
                        cy={topic.nodeCoords.y}
                        r={isActive ? 3.2 : isNeighbor ? 2.4 : 1.9}
                        fill={
                          isActive
                            ? '#E83B2B'
                            : isNeighbor
                              ? '#EFE7DA'
                              : 'rgba(239,231,218,0.45)'
                        }
                        stroke="#09291c"
                        strokeWidth="0.6"
                      />
                      <text
                        x={topic.nodeCoords.x}
                        y={topic.nodeCoords.y - 4.8}
                        textAnchor="middle"
                        fill={isActive ? '#EFE7DA' : 'rgba(239,231,218,0.7)'}
                        fontSize="3.1"
                        fontFamily="JetBrains Mono, monospace"
                        letterSpacing="0.06em"
                      >
                        {topic.index}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Domain Summary Box */}
            <motion.div
              key={activeTopic.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="border border-[#EFE7DA]/20 bg-[#09291c] p-6"
            >
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#E83B2B]">
                  {activeTopic.focusTag}
                </span>
                <span className="font-mono-tech text-[11px] text-[#EFE7DA]/60 tabular-nums">
                  {activeTopic.index} / 06
                </span>
              </div>
              <h3 className="font-editorial text-3xl font-semibold text-[#EFE7DA]">
                {activeTopic.title}
              </h3>
              <p className="text-sm text-[#EFE7DA]/80 mt-2 leading-relaxed">
                {activeTopic.description}
              </p>
            </motion.div>
          </div>

          {/* 6 Interactive Domain Selectors */}
          <div className="lg:col-span-6 divide-y divide-[#EFE7DA]/15 border-y border-[#EFE7DA]/15">
            {topics.map((topic, index) => {
              const isSelected = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedId(topic.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left px-5 py-5 sm:px-6 sm:py-6 transition-colors flex items-start justify-between gap-6 cursor-pointer ${
                    isSelected
                      ? 'bg-[#09291c]'
                      : 'bg-transparent hover:bg-[#EFE7DA]/[0.04]'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={`font-editorial text-2xl sm:text-3xl leading-none tabular-nums ${
                        isSelected ? 'text-[#E83B2B] italic' : 'text-[#EFE7DA]/45'
                      }`}
                    >
                      {topic.index}
                    </span>
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-[26px] font-semibold leading-tight text-[#EFE7DA]">
                        {topic.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#EFE7DA]/75 mt-1.5 leading-relaxed max-w-lg">
                        {topic.description}
                      </p>
                    </div>
                  </div>

                  {/* Subtle Editorial Progression Squares */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex items-center gap-1.5 pt-2 shrink-0"
                  >
                    {topics.map((t, dotIdx) => (
                      <span
                        key={t.id}
                        className={`w-1.5 h-1.5 ${
                          dotIdx <= index
                            ? isSelected
                              ? 'bg-[#E83B2B]'
                              : 'bg-[#EFE7DA]/80'
                            : 'bg-[#EFE7DA]/15'
                        }`}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
