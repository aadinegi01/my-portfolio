import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const distanceFromBottom =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setShowTopButton(window.scrollY > 520 && distanceFromBottom > 180);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#247BA0] via-[#87CEEB] to-[#247BA0] z-50 pointer-events-none shadow-[0_0_10px_rgba(135,206,235,0.65)]"
      />

      {showTopButton && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-[#FFFFFF]/90 backdrop-blur-md border border-[#87CEEB]/55 text-[#247BA0] hover:bg-[#247BA0] hover:border-[#247BA0] hover:text-[#FFFFFF] flex items-center justify-center shadow-[0_8px_24px_rgba(36,123,160,0.2)] transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
