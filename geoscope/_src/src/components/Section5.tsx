import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, animate } from "framer-motion";

const noise = { url: "./gen/Noise.png" };
const sideShadow = { url: "./gen/Side-Image-Container.png" };

const PIPELINE = "./paper/pipeline";
const IMAGES: string[] = [
  `${PIPELINE}/rgb_00000.jpg`, `${PIPELINE}/rgb_00025.jpg`, `${PIPELINE}/rgb_00050.jpg`, `${PIPELINE}/rgb_00075.jpg`, `${PIPELINE}/rgb_00099.jpg`,
  `${PIPELINE}/depth_0.jpg`, `${PIPELINE}/depth_1.jpg`,
  `${PIPELINE}/uncertainty_0.jpg`, `${PIPELINE}/uncertainty_1.jpg`,
  `${PIPELINE}/pointcloud_topdown.jpg`,
  `${PIPELINE}/rendered_00000.jpg`, `${PIPELINE}/rendered_00025.jpg`, `${PIPELINE}/rendered_00050.jpg`, `${PIPELINE}/rendered_00075.jpg`, `${PIPELINE}/rendered_00099.jpg`,
  `${PIPELINE}/rollout_00000.jpg`, `${PIPELINE}/rollout_00025.jpg`, `${PIPELINE}/rollout_00050.jpg`, `${PIPELINE}/rollout_00075.jpg`, `${PIPELINE}/rollout_00099.jpg`,
];

const COLS = [
  { width: 78,  itemH: 118, marginTopClass: "mt-[120px]" },
  { width: 105, itemH: 158, marginTopClass: "mt-[40px]" },
  { width: 120, itemH: 182, marginTopClass: "-mt-[40px]" },
  { width: 120, itemH: 182, marginTopClass: "-mt-[40px]" },
  { width: 120, itemH: 182, marginTopClass: "-mt-[40px]", white: true },
  { width: 120, itemH: 182, marginTopClass: "-mt-[40px]", white: true },
  { width: 120, itemH: 182, marginTopClass: "-mt-[40px]" },
  { width: 120, itemH: 182, marginTopClass: "-mt-[40px]" },
  { width: 105, itemH: 158, marginTopClass: "mt-[40px]" },
  { width: 78,  itemH: 118, marginTopClass: "mt-[120px]" },
];
const ITEMS_PER_COL = 5;

const randomImage = () => IMAGES[Math.floor(Math.random() * IMAGES.length)];

export function Section5() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [count, setCount] = useState("501.3");

  useEffect(() => {
    if (!inView) return;
    const controls = animate(501.3, 188.4, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (latest) => setCount(latest.toFixed(1)),
    });
    return () => controls.stop();
  }, [inView]);

  const [grid, setGrid] = useState<string[][]>(() =>
    COLS.map((c) => (c.white ? [] : Array.from({ length: ITEMS_PER_COL }, randomImage)))
  );

  useEffect(() => {
    const activeCells: { col: number; row: number }[] = [];
    COLS.forEach((c, ci) => {
      if (!c.white) {
        for (let r = 0; r < ITEMS_PER_COL; r++) activeCells.push({ col: ci, row: r });
      }
    });

    const id = setInterval(() => {
      setGrid((prev) => {
        const next = prev.map((col) => col.slice());
        for (let i = 0; i < 5; i++) {
          const cell = activeCells[Math.floor(Math.random() * activeCells.length)];
          next[cell.col][cell.row] = randomImage();
        }
        return next;
      });
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="results" ref={sectionRef} className="sticky top-0 z-0 h-[105vh] overflow-hidden bg-gradient-to-b from-[#2a2a2a] to-[#4a4a4a] font-['Inter_Tight',_sans-serif]">

      {/* 10-column grid */}
      <motion.div
        initial={{ scale: 1.4, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
        className="absolute inset-0 flex justify-center gap-[32px] z-10 w-max left-1/2 -translate-x-1/2"
      >
        <div className="flex justify-center gap-[32px] scale-[1.04]">
        {COLS.map((col, ci) => (
          <div key={ci} className={`flex flex-col gap-[20px] ${col.marginTopClass}`} style={{ width: `${col.width}px` }}>
            {Array.from({ length: ITEMS_PER_COL }).map((_, ri) => {
              const src = grid[ci]?.[ri];
              if (col.white) {
                return <div key={ri} className="w-full bg-white rounded-sm" style={{ height: `${col.itemH}px` }} />;
              }
              return (
                <div key={ri} className="relative w-full overflow-hidden rounded-sm" style={{ height: `${col.itemH}px` }}>
                  <AnimatePresence mode="wait">
                    <motion.img key={src} src={src} alt=""
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}
                      className="absolute inset-0 w-full h-full object-cover" />
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ))}
        </div>
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 z-20 bg-[#1b1b1b]/50 mix-blend-multiply pointer-events-none" />
      <div className="absolute inset-0 z-[110] bg-gradient-to-b from-[#1b1b1b] to-[#1b1b1b] opacity-[0.05] pointer-events-none" />
      <div className="absolute inset-0 z-[100] bg-cover bg-center bg-no-repeat opacity-[0.15] mix-blend-overlay pointer-events-none" style={{ backgroundImage: `url(${noise.url})` }} />

      {/* Center Text UI */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-[130]">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} viewport={{ once: true }}
          className="text-white/80 text-xl font-normal mb-2">
          Long-horizon FVD drops from 501 to
        </motion.div>

        <div className="text-white text-[88px] sm:text-[120px] lg:text-[160px] leading-none font-[550] mb-4">
          {count}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} viewport={{ once: true }}
          className="text-white text-2xl lg:text-3xl mb-[110px]">
          on 20s rollouts, nuPlan-Turns
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} viewport={{ once: true }}
          className="text-zinc-300 text-base lg:text-lg text-center max-w-[280px] sm:max-w-sm mb-[110px] leading-relaxed px-4">
          Anchoring generation to the SLAM point cloud keeps long, controllable rollouts geometrically consistent with the road.
        </motion.p>

        <motion.button initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} viewport={{ once: true }}
          className="bg-white text-black text-xl font-normal px-10 py-5 rounded-[2px] hover:bg-gray-100 transition-colors">
          View Full Results Table
        </motion.button>
      </div>

      {/* Absolute Top Layer Side Shadow */}
      <img src={sideShadow.url} alt="" className="absolute top-0 left-1/2 -translate-x-1/2 w-[984px] h-full object-cover pointer-events-none z-[120]" />
    </section>
  );
}
