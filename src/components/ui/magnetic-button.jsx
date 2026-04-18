"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function MagneticButton({ href, children, className = "" }) {
  return (
    <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
      <Link
        href={href}
        className={`inline-flex items-center justify-center border-2 border-black bg-[#5d82a7] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#4f7396] ${className}`}
      >
        {children}
      </Link>
    </motion.div>
  );
}
