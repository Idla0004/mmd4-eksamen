"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Loading() {
  return (
    <motion.section
      className="loading-state"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="loading-container">
        <h1>Summoning content...</h1>
        <Image
          src="/assets/pentagramloading.gif"
          width={500}
          height={500}
          alt="gif of pentagram rotating"
          className="pentagram-loading"
          loading="lazy"
        />
      </div>
    </motion.section>
  );
}
