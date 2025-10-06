"use client";

import { inter, kumbhSans } from "@/lib/font";
import { H2 } from "@/components/ui/typography";
import { motion } from "framer-motion";

export function FeaturesHeader() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-dark-10 px-4 border-t border-b border-dark-15"
    >
      <div className="size-full w-fit box-border flex flex-col gap-4 items-start mx-auto grid w-full max-w-6xl py-[60px]">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="bg-dark-20 rounded-[4px] inline-flex w-fit justify-center px-[10px] py-[6px]"
        >
          <p
            className={`${inter.className} text-white md:text-base text-sm leading-[1.5] tracking-[-0.6px] font-medium`}
          >
            Unlock the Power of
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.05 }}
        >
          <H2
            className={`${kumbhSans.className} text-white  leading-[1.3] tracking-[-1.74px] font-medium`}
            style={{ fontVariationSettings: "'YOPQ' 300" }}
          >
            FutureTech Features
          </H2>
        </motion.div>
      </div>
    </motion.section>
  );
}
