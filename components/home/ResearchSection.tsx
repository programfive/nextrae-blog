"use client";

import { H3, H4, P } from "@/components/ui/typography";
import { kumbhSans } from "@/lib/font";
import {BookIcon } from "@/components/icons"
import { motion } from "framer-motion";
export function ResearchSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full"
    >
      <div className="mx-auto grid w-full max-w-6xl md:grid-cols-10 gap-0 px-4 md:px-0">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
          className="flex flex-col mt-4 md:mt-0 col-span-4 items-start justify-center gap-12"
        >
          {/* Icon placeholder matching aspect */}
          <div className="h-20 w-[92.384px] relative">
            <div className="absolute inset-0 grid place-items-center">
              <BookIcon className="size-20" />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <H3
              className={`${kumbhSans.className} text-white`}
              style={{ fontVariationSettings: "'YOPQ' 300" }}
            >
              Research Insights Blogs
            </H3>
            <P className="text-grey-60">
              Dive deep into future technology concepts with our research section.
            </P>
          </div>
        </motion.div>

        {/* Right column */}
        <div className="md:border-l col-span-6 border-dark-15 py-12 md:py-10 md:pl-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 1 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.08, delayChildren: 0.05 },
              },
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-[30px]"
          >
            {/* Card 1 */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="rounded-[12px] border border-dark-15 bg-dark-10 p-4"
            >
              <H4 className="text-white tracking-[-0.72px] font-medium">Depth</H4>
              <P className="mt-2 text-grey-60 tracking-[-0.54px]">
                500+ research articles for in-depth understanding.
              </P>
            </motion.div>
            {/* Card 2 */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="rounded-[12px] border border-dark-15 bg-dark-10 p-4"
            >
              <H4 className="text-white tracking-[-0.72px] font-medium">Graphics</H4>
              <P className="mt-2 text-grey-60 tracking-[-0.54px]">
                Visual aids and infographics to enhance comprehension.
              </P>
            </motion.div>
            {/* Card 3 */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="rounded-[12px] border border-dark-15 bg-dark-10 p-4"
            >
              <H4 className="text-white tracking-[-0.72px] font-medium">Trends</H4>
              <P className="mt-2 text-grey-60 tracking-[-0.54px]">
                Explore emerging trends in future technology research.
              </P>
            </motion.div>
            {/* Card 4 */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="rounded-[12px] border border-dark-15 bg-dark-10 p-4"
            >
              <H4 className="text-white tracking-[-0.72px] font-medium">Contributors</H4>
              <P className="mt-2 text-grey-60 tracking-[-0.54px]">
                Contributions from tech researchers and academics.
              </P>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

