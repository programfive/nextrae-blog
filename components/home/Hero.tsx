"use client";

import { H1, H3, Lead, P } from "@/components/ui/typography";
import { kumbhSans } from "@/lib/font";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
export function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative w-full overflow-hidden "
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1  px-4 md:grid-cols-5 md:gap-6 ">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
          className="md:col-span-3 flex flex-col gap-2 md:gap-3 pt-8 md:pt-10"
        >
          <div className="space-y-2">
            <H3 className={cn(kumbhSans.className, "text-dark-40")}>
              Your Journey to Tomorrow Begins Here
            </H3>

            <H1 className={cn(kumbhSans.className)}>
              Explore the Frontiers of Artificial Intelligence
            </H1>
            <P className="text-grey-50 mt-6">
              Welcome to the epicenter of AI innovation. FutureTech AI News is
              your passport to a world where machines think, learn, and reshape
              the future.
            </P>
          </div>
          <div className="relative mt-6 md:mt-10 z-10">
            {/* Full-bleed divider that extends beyond the container */}
            <div className="pointer-events-none z-10 absolute left-1/2 top-0 w-screen -translate-x-1/2 border-b border-dark-15 relative z-0" />

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 1 },
                show: { opacity: 1, transition: { staggerChildren: 0.08 } },
              }}
              className="grid grid-cols-3 md:flex items-stretch md:items-start divide-x divide-dark-15 "
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex-1 pr-2 md:pr-4 py-4 md:py-6 flex flex-col h-full"
              >
                <p className="font-semibold text-3xl">
                  300<span className="text-yellow-55">+</span>
                </p>
                <P className="text-grey-60">Resources available</P>
              </motion.div>
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex-1 px-2 md:px-4 py-4 md:py-6 flex flex-col h-full"
              >
                <p className="font-semibold text-3xl">
                  12k<span className="text-yellow-55">+</span>
                </p>
                <P className="text-grey-60">Total Downloads</P>
              </motion.div>
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex-1 px-2 md:px-4 py-4 md:py-6 flex flex-col h-full"
              >
                <p className="font-semibold text-3xl">
                  10k<span className="text-yellow-55">+</span>
                </p>
                <P className="text-grey-60">Active Users</P>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative z-20 bg-dark-08 md:border-l border-dark-15 col-span-2 rounded-lg overflow-hidden md:rounded-none"
        >
          {/* Imagen con blend mode y gradiente para fundirla */}
          <div className="md:absolute left-0 top-0 w-full">
            <div className="w-full h-[420px] md:h-full">
              <Image
                src="/images/hero.svg"
                alt="AI rays background"
                width={894}
                height={601}
                className="w-full h-full object-contain object-left md:object-center"
                style={{
                  mixBlendMode: "screen",
                  opacity: 0.9,
                  filter: "brightness(0.8)",
                }}
              />
            </div>
          </div>

          {/* Overlay card */}
          <div className="absolute max-w-md left-4 right-4 bottom-3 md:left-5 md:right-5 md:bottom-5 z-10 p-3 md:p-4 ">
            <div className="flex flex-col gap-2 mb-2">
              <div className="flex border border-dark-15 -space-x-2 bg-dark-10 rounded-full px-2 py-1 w-fit ">
                {["1.png", "2.png", "3.png", "4.png"].map((name, i) => (
                  <Image
                    key={name}
                    src={`/images/avatars/${name}`}
                    alt={`Avatar ${i + 1}`}
                    width={120}
                    height={120}
                    className="h-10 w-10 md:h-12 md:w-12 rounded-full border-2  border-dark-40 bg-dark-15 object-cover"
                  />
                ))}
              </div>
              <Lead>Explore 1000+ resources</Lead>
            </div>
            <P className="text-grey-60">
              Over 1,000 articles on emerging tech trends and breakthroughs.
            </P>
            <Button
              variant="outline"
              className="mt-4 [&_svg]:size-5 w-full md:w-auto "
            >
              <span>Explore Resources</span>
              <ArrowUpRight className="text-yellow-55" />
            </Button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
