"use client";

import { H3, H4, P } from "@/components/ui/typography";
import { kumbhSans } from "@/lib/font";
import {SplitIcon } from "@/components/icons"
import { motion } from "framer-motion";
export function BlogSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full border-b border-dark-15"
    >
      <div className="mx-auto grid w-full max-w-6xl md:grid-cols-10 gap-0 px-4 md:px-0">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
          className="flex flex-col mt-4 md:mt-0  col-span-4 items-start justify-center gap-12"
        >
          {/* Small icon placeholder (replace with asset if desired) */}
          <div className="relative size-20 overflow-hidden">
            <div className="absolute inset-[10%] grid place-items-center">
              <SplitIcon className="size-20" />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <H3
              className={`${kumbhSans.className} text-white `}
              style={{ fontVariationSettings: "'YOPQ' 300" }}
            >
              Future Technology Blog
            </H3>
            <P className='text-grey-60'>
              Stay informed with our blog section dedicated to future
              technology.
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
              <H4
                className={`text-white tracking-[-0.72px] font-medium`}
              >
                Quantity
              </H4>
              <P className={`mt-2 text-grey-60  tracking-[-0.54px]`}>
                Over 1,000 articles on emerging tech trends and breakthroughs.
              </P>
            </motion.div>
            {/* Card 2 */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="rounded-[12px] border border-dark-15 bg-dark-10 p-4"
            >
              <H4
                className={`text-white tracking-[-0.72px] font-medium`}
              >
                Variety
              </H4>
              <P className={`mt-2 text-grey-60 tracking-[-0.54px]`}>
                Articles cover fields like AI, robotics, biotechnology, and
                more.
              </P>
            </motion.div>
            {/* Card 3 */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="rounded-[12px] border border-dark-15 bg-dark-10 p-4"
            >
              <H4
                className={`text-white tracking-[-0.72px] font-medium`}
              >
                Frequency
              </H4>
              <P className={`mt-2 text-grey-60 tracking-[-0.54px]`}>
                Fresh content added daily to keep you up to date.
              </P>
            </motion.div>
            {/* Card 4 */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="rounded-[12px] border border-dark-15 bg-dark-10 p-4"
            >
              <H4
                className={`text-white tracking-[-0.72px] font-medium`}
              >
                Authoritative
              </H4>
              <P className={`mt-2 text-grey-60 tracking-[-0.54px]`}>
                Written by our team of tech experts and industry professionals.
              </P>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

