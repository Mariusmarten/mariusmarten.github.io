import { motion } from "framer-motion";
import lineAsset from "@/assets/Line.svg.asset.json";
import { WaveGrid } from "./WaveGrid";

const cardAsset = { url: "./paper/pipeline/rendered_00050.jpg" };

const tabs = [
  { label: "ANCHOR (TRAIN-FREE)", active: false },
  { label: "ADALN ADAPTER", active: false },
  { label: "GATED CROSS-ATTENTION", active: true },
  { label: "COMBINED", active: false },
];

const listItems = [
  "Anchor — 0 additional parameters",
  "AdaLN adapter — 43.2M parameters",
  "Gated cross-attention — 59.1M parameters",
  "Combined — 102.3M parameters",
];

export function Section4() {
  return (
    <section className="w-full min-h-[90vh] bg-[#1b1b1b] text-white px-5 py-12 lg:px-10 lg:py-20 flex flex-col overflow-hidden font-['Inter_Tight',_sans-serif]">
      {/* Top Tabs */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap w-full gap-3 lg:gap-5 mb-8 lg:mb-10">
        {tabs.map((t, index) => (
          <motion.div
            key={t.label}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, ease: "backOut", delay: index * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className={`uppercase text-sm lg:text-base px-4 py-3 lg:px-6 text-center w-full sm:flex-1 ${
              t.active ? "bg-[#DE7D4D] text-black" : "bg-neutral-800 text-white/60"
            }`}
          >
            {t.label}
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 w-full max-w-[1728px] mx-auto">
        {/* Left Column */}
        <div className="col-span-1 lg:col-span-6 flex flex-col">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-[36px] sm:text-5xl lg:text-[60px] leading-tight mb-4 lg:whitespace-nowrap"
          >
            A trust spectrum of conditioning strategies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-white/50 text-base max-w-md mb-8"
          >
            From a train-free geometric anchor to a fully learned gated
            cross-attention adapter — pick the point on the spectrum that
            matches how much you trust the reconstruction.
          </motion.p>
          <motion.button
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4, ease: "backOut" }}
            viewport={{ once: true, margin: "-50px" }}
            className="bg-zinc-300 text-black text-base px-8 py-3 w-fit mb-24 rounded-sm"
          >
            Read the paper
          </motion.button>

          <div className="mt-auto max-w-[384px]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-sm text-white mb-1"
            >
              Parameter cost per conditioning strategy
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-sm text-white/50 mb-6"
            >
              Heavier adapters trust the base model less and the geometric
              anchor more — each point trades compute for controllability.
            </motion.div>
            {listItems.map((item, i) => (
              <div key={item} className="relative py-4">
                <motion.div
                  initial={{ width: "0%" }}
                  whileInView={{ width: "82%" }}
                  transition={{ duration: 0.6, delay: 0.6 + i * 0.1, ease: "easeInOut" }}
                  viewport={{ once: true }}
                  className="absolute top-0 left-0 h-px bg-neutral-700"
                />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.1, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="text-white/30 text-sm"
                >
                  {item}
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, y: 150 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
          viewport={{ once: true, margin: "-50px" }}
          className="col-span-1 lg:col-span-6 relative flex items-center justify-center"
        >
          <div className="flex flex-col items-center pt-[30px] pb-[15px] relative w-full h-fit self-center overflow-hidden bg-[#2F2F2F]">
            {/* 3D Wave Grid */}
            <div
              className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
              style={{
                WebkitMaskImage: "radial-gradient(ellipse at center, black 0%, transparent 70%)",
                maskImage: "radial-gradient(ellipse at center, black 0%, transparent 70%)",
              }}
            >
              <WaveGrid />
            </div>

            {/* Layer 2: Static iPhone Camera Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none z-10">
              <div className="grid grid-cols-3 grid-rows-3 w-full h-full opacity-10">
                {Array.from({ length: 9 }).map((_, i) => {
                  const col = i % 3;
                  const row = Math.floor(i / 3);
                  const borderR = col < 2 ? "border-r border-white" : "";
                  const borderB = row < 2 ? "border-b border-white" : "";
                  return <div key={i} className={`${borderR} ${borderB}`} />;
                })}
              </div>
            </div>

            {/* Card */}
            <div className="relative z-20 w-[280px] lg:w-[340px]">
              <img
                src={cardAsset.url}
                alt="Prospective render conditioning the world model"
                className="block w-full h-auto shadow-2xl rounded-lg"
              />

              {/* Equalizer Bars — dotted columns matching reference shape */}
              <div className="absolute z-30 left-[12px] right-[12px] bottom-[38%] h-[8%] flex justify-between items-end gap-[3px] overflow-hidden pointer-events-none">
                {[
                  10, 15, 20, 15, 10, 15, 20, 15, 10, 15, 10, 5, 15, 25, 40, 55, 70, 85, 90, 95, 90, 85, 70, 55, 40, 25,
                  15, 10, 15, 20, 30, 20, 15, 10, 15, 20, 25, 15, 10, 15,
                ].map((peak, i) => {
                  const low = Math.max(8, peak * 0.35);
                  const duration = 0.5 + (i % 5) * 0.12;
                  const delay = (i % 7) * 0.08;
                  return (
                    <motion.div
                      key={i}
                      className="flex-1 w-[3px] bg-transparent border-l-[3px] border-dotted border-white/80"
                      initial={{ height: `${low}%` }}
                      animate={{
                        height: [`${low}%`, `${peak}%`, `${low}%`],
                        opacity: [0.6, 1, 0.6],
                      }}
                      transition={{
                        duration,
                        delay,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Pagination Line — 40px below card */}
            <img src={lineAsset.url} alt="" className="relative z-20 mt-[40px] opacity-0" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
