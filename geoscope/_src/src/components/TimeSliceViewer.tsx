import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Scene } from "../data/scenes";

const pad = (n: number) => String(n).padStart(5, "0");

const PANELS = [
  { key: "rgb", label: "RGB Input" },
  { key: "depth", label: "Predicted Depth" },
  { key: "uncertainty", label: "Predicted Uncertainty" },
] as const;

function frameSrc(
  base: string,
  scene: Scene,
  key: (typeof PANELS)[number]["key"],
  idx: number
) {
  const l = scene.lSuffixes[idx];
  if (key === "rgb") return `${base}${scene.dir}/rgb_web/rgb_kf${pad(idx)}.jpg`;
  if (key === "depth") return `${base}${scene.dir}/depth/depth_kf${pad(idx)}_${l}.png`;
  return `${base}${scene.dir}/uncertainty/unc_kf${pad(idx)}_${l}.png`;
}

export function TimeSliceViewer({ scene }: { scene: Scene }) {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const base = import.meta.env.BASE_URL;

  // Reset the scrubber whenever the active scene changes.
  useEffect(() => {
    setFrame(0);
    setPlaying(false);
  }, [scene.id]);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setFrame((f) => (f + 1) % scene.frameCount);
    }, 200);
    return () => clearInterval(id);
  }, [playing, scene.frameCount]);

  return (
    <section className="relative w-full overflow-hidden bg-[#1b1b1b] px-5 pt-0 pb-6 font-['Inter_Tight',_sans-serif] font-light text-white lg:px-10 lg:pt-0 lg:pb-8">
      <motion.p
        className="text-sm text-white/50 lg:text-base"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        Scrub through time to see RGB, depth, and uncertainty evolve together.
      </motion.p>

      <div className="mt-4 flex items-center gap-4 lg:mt-6">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause" : "Play"}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/40 hover:text-white"
        >
          {playing ? (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
              <rect x="0" y="0" width="3" height="10" />
              <rect x="7" y="0" width="3" height="10" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
              <polygon points="0,0 10,5 0,10" />
            </svg>
          )}
        </button>
        <span className="w-10 shrink-0 text-xs uppercase tracking-wide text-white/40 lg:text-sm">
          Time
        </span>
        <input
          type="range"
          min={0}
          max={scene.frameCount - 1}
          step={1}
          value={frame}
          onChange={(e) => {
            setPlaying(false);
            setFrame(Number(e.target.value));
          }}
          className="h-1 w-full flex-1 cursor-pointer appearance-none rounded-full bg-white/15 accent-white"
          aria-label="Scrub time"
        />
        <span className="w-16 shrink-0 text-right text-xs tabular-nums text-white/40 lg:text-sm">
          {frame + 1} / {scene.frameCount}
        </span>
      </div>

      <motion.div
        className="mt-4 grid grid-cols-1 overflow-hidden rounded-sm border border-white/10 bg-[#111111] sm:grid-cols-3 lg:mt-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {PANELS.map((panel, index) => (
          <div
            key={panel.key}
            className={`relative aspect-video w-full ${
              index > 0 ? "border-t border-white/10 sm:border-t-0 sm:border-l" : ""
            }`}
          >
            <img
              src={frameSrc(base, scene, panel.key, frame)}
              alt={panel.label}
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-2 left-2 rounded-sm bg-black/60 px-2 py-1 text-[10px] uppercase tracking-wide text-white/80 backdrop-blur-sm lg:text-xs">
              {panel.label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
