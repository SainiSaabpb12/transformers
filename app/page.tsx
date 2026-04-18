"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import TransformerScrollCanvas from "@/components/TransformerScrollCanvas";
import TransformerExperience from "@/components/TransformerExperience";

export default function Home() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-black text-white">
      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <TransformerScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={204}
            imageFolderPath="/images/transformer-sequence"
          />
          <TransformerExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>
    </main>
  );
}