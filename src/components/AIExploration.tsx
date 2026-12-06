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

  // Build unique bidirectional edge list for SVG neural topology
  const edgePairs: Array<{ from: (typeof topics)[number]; to: (typeof topics)[number]; key: string }> = [];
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
      className="scroll-mt-16 border-b border-[#242424] bg-[#050505] relative overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto border-x border-[#242424]">
        {/* Section Header */}
        <div className="p-6 sm:p-10 lg:p-12 border-b border-[#242424] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#A0A0A0] mb-4">
              <span className="text-[#E50935]">03</span> / BEYOND THE CODE
            </p>
            <h2 className="font-display text-[clamp(3.1rem,5.5vw,5.25rem)] leading-[0.9] tracking-[0.02em] text-white uppercase">
              {portfolioData.aiExploration.headingLines.map((line, i) => (
                <span key={line} className="block">
                  {i === 1 ? <span className="text-[#E50935]">{line}</span> : line}
                </span>
              ))}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#A0A0A0]">
              {portfolioData.aiExploration.subtitle}
            </p>
          </div>
        </div>

        {/* Interactive Neural Topology + Domain Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Interactive Neural Map Canvas */}
          <div className="lg:col-span-6 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-[#242424] bg-[#0A0A0A] flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
              <span>NEURAL TOPOLOGY EXPLORER</span>
              <span className="text-[#E50935]">AREA OF INTEREST · {activeTopic.index}</span>
            </div>

            <div className="relative border border-[#242424] bg-[#050505] bg-editorial-grid aspect-[16/11] w-full overflow-hidden">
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
                      stroke={isConnectedToActive ? '#E50935' : '#242424'}
                      strokeWidth={isConnectedToActive ? 0.55 : 0.3}
                      strokeOpacity={isConnectedToActive ? 0.9 : 0.85}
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
                          fill="rgba(229, 9, 53, 0.18)"
                        />
                      )}
                      <circle
                        cx={topic.nodeCoords.x}
                        cy={topic.nodeCoords.y}
                        r={isActive ? 3.2 : isNeighbor ? 2.4 : 1.9}
                        fill={
                          isActive
                            ? '#E50935'
                            : isNeighbor
                              ? '#FFFFFF'
                              : '#656565'
                        }
                        stroke="#050505"
                        strokeWidth="0.6"
                      />
                      <text
                        x={topic.nodeCoords.x}
                        y={topic.nodeCoords.y - 4.8}
                        textAnchor="middle"
                        fill={isActive ? '#FFFFFF' : '#A0A0A0'}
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
              className="border border-[#242424] bg-[#050505] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#E50935]">
                  {activeTopic.focusTag}
                </span>
                <span className="font-mono-tech text-[11px] text-[#656565]">
                  {activeTopic.index} / 06
                </span>
              </div>
              <h3 className="font-display text-3xl tracking-wide text-white uppercase">
                {activeTopic.title}
              </h3>
              <p className="text-sm text-[#A0A0A0] mt-2 leading-relaxed">
                {activeTopic.description}
              </p>
            </motion.div>
          </div>

          {/* 6 Topic Selector Rows */}
          <div className="lg:col-span-6 divide-y divide-[#242424]">
            {topics.map((topic, index) => {
              const isSelected = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedId(topic.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left p-6 sm:px-8 sm:py-7 transition-colors flex items-start justify-between gap-6 ${
                    isSelected
                      ? 'bg-[#101010]'
                      : 'bg-[#050505] hover:bg-[#0A0A0A]'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={`font-display text-3xl leading-none tabular-nums ${
                        isSelected ? 'text-[#E50935]' : 'text-[#656565]'
                      }`}
                    >
                      {topic.index}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl sm:text-[28px] leading-tight tracking-wide text-white uppercase">
                        {topic.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A0A0A0] mt-1.5 leading-relaxed max-w-lg">
                        {topic.description}
                      </p>
                    </div>
                  </div>

                  {/* LUMORA-inspired square progress indicator blocks */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex items-center gap-1 pt-2 shrink-0"
                  >
                    {topics.map((t, dotIdx) => (
                      <span
                        key={t.id}
                        className={`w-1.5 h-1.5 ${
                          dotIdx <= index
                            ? isSelected
                              ? 'bg-[#E50935]'
                              : 'bg-white'
                            : 'bg-[#242424]'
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
