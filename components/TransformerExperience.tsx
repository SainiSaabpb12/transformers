"use client";

import { MotionValue, useTransform, motion } from "framer-motion";

export default function TransformerExperience({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <motion.h1 style={{ opacity }} className="text-4xl font-bold">
        TRANSFORMATION SEQUENCE
      </motion.h1>
    </div>
  )
}