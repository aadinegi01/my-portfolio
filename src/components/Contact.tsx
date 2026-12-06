import { portfolioData } from '../data/portfolioData';

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b border-[#242424] bg-[#050505]"
    >
      <div className="max-w-[1380px] mx-auto border-x border-[#242424] p-6 sm:p-10 lg:p-14">
        <div>
          <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#A0A0A0] mb-4">
            <span className="text-[#E50935]">07</span> / GET IN TOUCH
          </p>
          <h2 className="font-display text-[clamp(3.1rem,5.5vw,5.25rem)] leading-[0.9] tracking-[0.02em] text-white uppercase">
            {portfolioData.contact.headingLines.map((line, i) => (
              <span key={line} className="block">
                {i === 2 ? <span className="text-[#E50935]">{line}</span> : line}
              </span>
            ))}
          </h2>
          <p className="text-sm sm:text-[15px] text-[#A0A0A0] mt-6 leading-relaxed max-w-xl">
            {portfolioData.contact.supportingText}
          </p>
        </div>
      </div>
    </section>
  );
}
