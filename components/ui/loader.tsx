"use client";
import { motion } from "motion/react";
import React from "react";

export const LoaderOne = ({ height = 4, width = 4}: { height: number, width: number}) => {
  const transition = (x: number) => {
    return {
      duration: 1,
      repeat: Infinity,
      repeatType: "loop" as const,
      delay: x * 0.2,
      ease: "easeInOut",
    };
  };
  return (
    <div className="flex items-center gap-2">
      <motion.div
        initial={{
          y: 0,
        }}
        animate={{
          y: [0, 10, 0],
        }}
        transition={transition(0)}
        className={`h-${height} w-${width} rounded-full border border-violet-400 bg-gradient-to-b from-violet-700 to-pink-400`}
      />
      <motion.div
        initial={{
          y: 0,
        }}
        animate={{
          y: [0, 10, 0],
        }}
        transition={transition(1)}
        className={`h-${height} w-${width} rounded-full border border-violet-400 bg-gradient-to-b from-violet-700 to-pink-400`}
      />
      <motion.div
        initial={{
          y: 0,
        }}
        animate={{
          y: [0, 10, 0],
        }}
        transition={transition(2)}
        className={`h-${height} w-${width} rounded-full border border-violet-400 bg-gradient-to-b from-violet-700 to-pink-400`}
      />
    </div>
  );
};

