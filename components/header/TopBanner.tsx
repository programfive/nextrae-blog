"use client";

import { ArrowUpRight } from "@/components/icons/arrow-up-right";
import { P } from '../ui/typography';

export default function TopBanner() {
  return (
    <div
      data-name="Top Banner"
      data-node-id="102:571"
      className="w-full border-b border-neutral-800 "
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-1 md:gap-2 px-4 py-2.5 flex-wrap md:flex-nowrap text-center">
        <P className='text-grey-60 leading-snug text-sm'>
          Subscribe to our Newsletter For New & latest Blogs and Resources
        </P>
        <ArrowUpRight className="text-yellow-55 hidden md:inline-block" size={12} />
      </div>
    </div>
  );
}
