import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface ParallaxTextProps {
  children: string;
  baseVelocity?: number;
}

const ParallaxText = ({ children, baseVelocity = 5 }: ParallaxTextProps) => {
  const baseX = useRef(0);
  
  const { scrollY } = useScroll();
  const scrollVelocity = useTransform(scrollY, [0, 1000], [0, baseVelocity * 100]);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const x = useTransform(smoothVelocity, (v) => `${-v % 100}%`);

  return (
    <div className="overflow-hidden whitespace-nowrap flex flex-nowrap py-4">
      <motion.div className="flex whitespace-nowrap flex-nowrap" style={{ x }}>
        {[...Array(4)].map((_, i) => (
          <span
            key={i}
            className="text-6xl md:text-8xl font-bold mr-8 gradient-text opacity-20"
          >
            {children} •
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default ParallaxText;
