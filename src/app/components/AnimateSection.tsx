"use client";

import { motion } from 'framer-motion';

interface AnimateSectionProps {
  children: React.ReactNode;
  delay?: number;
}

export default function AnimateSection({ children, delay = 0 }: AnimateSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}