import { useState } from "react";
import { motion } from "framer-motion";
import { SCENES } from "../data/scenes";
import { TimeSliceViewer } from "./TimeSliceViewer";
import { PointCloudViewer } from "./PointCloudViewer";

export function SceneExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scene = SCENES[activeIndex];

  return (
    <>
      <div id="method" className="relative w-full bg-[#1b1b1b] px-5 pt-16 pb-6 font-['Inter_Tight',_sans-serif] font-light text-white lg:px-10 lg:pt-24 lg:pb-8">
        <div className="relative z-10 flex w-full flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <motion.h2
            className="text-[36px] leading-[1.05] font-light sm:text-5xl lg:text-[64px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            1 — Offline SLAM
          </motion.h2>
        </div>

        <div className="mt-8 flex flex-wrap gap-2 lg:mt-12">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-wide transition-colors lg:text-sm ${
                i === activeIndex
                  ? "border-white bg-white text-black"
                  : "border-white/20 text-white/50 hover:border-white/40 hover:text-white"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <TimeSliceViewer scene={scene} />
      <PointCloudViewer plyPath={scene.plyPath} />
    </>
  );
}
