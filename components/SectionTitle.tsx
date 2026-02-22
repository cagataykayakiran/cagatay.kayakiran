"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  number: string;
  title: string;
}

export default function SectionTitle({ number, title }: SectionTitleProps) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="mb-14 flex items-center gap-3 text-2xl font-bold md:text-3xl"
    >
      <span className="font-[family-name:var(--font-mono)] text-base font-medium text-accent">
        {number}
      </span>
      {title}
      <span className="ml-5 h-px max-w-[300px] flex-1 bg-border" />
    </motion.h2>
  );
}
