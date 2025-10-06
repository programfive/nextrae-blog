import { Features } from "@/components/home/Features";
import { Hero } from "@/components/home/Hero";
import { FeaturesHeader } from "@/components/home/FeaturesHeader";
import { BlogSection } from "@/components/home/BlogSection";
import { ResearchSection } from "@/components/home/ResearchSection";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center">
      <div className="w-full">
        <Hero />
        <Features />
        <FeaturesHeader />
        <BlogSection />
        <ResearchSection />
      </div>
    </main>
  );
}
