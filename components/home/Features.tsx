"use client";

import {
  ArrowUpRight,
  LeafIcon,
  NodesIcon,
  RadialIcon,
} from "@/components/icons";
import { motion } from "framer-motion";
import type { ComponentType, SVGProps } from "react";
import { Lead, P } from "../ui/typography";

type Feature = {
  title: string;
  sub: string;
  desc: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const features: Feature[] = [
  {
    title: "Latest News Updates",
    sub: "Stay Current",
    desc: "Over 1,000 articles published monthly",
    Icon: RadialIcon,
  },
  {
    title: "Expert Contributors",
    sub: "Trusted Insights",
    desc: "50+ renowned AI experts on our team",
    Icon: NodesIcon,
  },
  {
    title: "Global Readership",
    sub: "Worldwide Impact",
    desc: "2 million monthly readers",
    Icon: LeafIcon,
  },
];

export function Features() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="w-full border-t border-dark-15 "
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 1 },
          show: { opacity: 1, transition: { staggerChildren: 0.08 } },
        }}
        className="mx-auto grid w-full max-w-6xl grid-cols-1 md:grid-cols-3"
      >
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className={
              i !== 0
                ? "border-t border-white/10 md:border-l md:border-t-0"
                : ""
            }
          >
            <div className="px-4 py-10">
              <div className="mb-6 flex items-center gap-4">
                <div className="grid size-12 place-items-center rounded-full bg-dark-08">
                  <f.Icon className="size-[50px] text-yellow-55" />
                </div>
                <div>
                  <Lead className="font-normal ">{f.title}</Lead>
                  <P className="text-grey-60">{f.sub}</P>
                </div>
                <button className="ml-auto inline-grid  place-items-center rounded-full bg-yellow-55 text-dark-08 p-2">
                  <ArrowUpRight className="size-[12px]" />
                </button>
              </div>
              <P className="text-grey-60">{f.desc}</P>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}

