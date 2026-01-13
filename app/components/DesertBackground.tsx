'use client'

import { motion, useScroll, useTransform } from 'framer-motion';

interface Props {
  intensity?: number; // valeur positive, ex: 100..300
}

export default function DesertBackground({ intensity = 300 }: Props) {
  const { scrollYProgress } = useScroll();

  // map scroll [0..1] -> [0..-intensity]
  const y = useTransform(scrollYProgress, [0, 1], [0, -intensity]);

  return (
    <motion.div
      style={{
        y, // framer-motion utilise y pour translateY
        backgroundImage: "url('/nextjs/assets/desert.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      className="fixed inset-0 w-full h-full -z-10"
    />
  );
}
