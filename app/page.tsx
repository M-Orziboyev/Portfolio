import { Suspense } from "react";
import { Hero } from "@/components/home/Hero";
import { StackMarquee } from "@/components/home/StackMarquee";
import { Work } from "@/components/home/Work";
import { About } from "@/components/home/About";
import { Activity } from "@/components/home/Activity";
import { Certificates } from "@/components/home/Certificates";

// Re-generate the page in the background at most every 10 minutes,
// so the GitHub section stays live without slowing anyone down.
export const revalidate = 600;

export default function Home() {
  return (
    <>
      <Hero />
      <StackMarquee />
      <Work />
      <About />
      <Certificates />
      <Suspense fallback={<div id="activity" className="min-h-[40rem] border-t border-line" />}>
        <Activity />
      </Suspense>
    </>
  );
}
