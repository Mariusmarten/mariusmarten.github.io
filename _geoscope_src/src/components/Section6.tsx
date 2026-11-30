import { motion } from "framer-motion";
import noise from "@/assets/Noise.png.asset.json";
import arrow from "@/assets/Arrow45.svg";

const bgCard = { url: "./paper/pipeline/rendered_00075.jpg" };
const firstCard = { url: "./paper/rollout_comparison_seq0020.gif" };

const ITEMS = [
  "FVD 501.3 \u2192 188.4 on nuPlan-Turns (20s rollout)",
  "FVD 244.4 \u2192 153.9 on Waymo held-out scenes",
  "Keypoint matches 61.4 \u2192 148.4 vs. base model",
  "Depth AbsRel 0.316 \u2192 0.206 on rendered views",
  "Trajectory ADE 16.9 \u2192 9.9 on controllable rollouts",
  "Gated cross-attention ranks best across ablations",
];

export function Section6() {
  return (
    <section className="relative z-40 w-full min-h-screen bg-[#1b1b1b] overflow-hidden font-['Inter_Tight',_sans-serif]">
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full h-full">
        {/* LEFT */}
        <div className="relative col-span-1 w-full h-full flex flex-col justify-start items-center lg:items-start pt-20 pb-20 px-10 lg:pt-[140px] lg:pb-[140px] lg:px-[125px]">
          <motion.img
            src={bgCard.url}
            alt=""
            className="absolute left-0 right-0 top-20 bottom-20 lg:top-[140px] lg:bottom-[140px] w-full object-cover z-0"
            initial={{ y: 150, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
          <motion.img
            src={firstCard.url}
            alt=""
            className="relative z-10 w-full max-w-[530px] h-auto object-contain shadow-2xl mt-10 lg:mt-20"
            initial={{ y: 150, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          />
          <div
            className="absolute left-0 right-0 top-20 bottom-20 lg:top-[140px] lg:bottom-[140px] z-20 bg-repeat opacity-[0.15] mix-blend-overlay pointer-events-none"
            style={{ backgroundImage: `url(${noise.url})` }}
          />
        </div>

        {/* RIGHT */}
        <div className="col-span-1 flex flex-col pt-20 pb-20 px-10 lg:pt-[140px] lg:pb-[140px] lg:pr-[120px] lg:pl-10 font-['Inter_Tight',_sans-serif]">
          <div className="flex flex-col items-start gap-6 w-full lg:flex-row lg:justify-between lg:items-start lg:gap-8">
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-[60px] leading-[1.05] font-['Inter_Tight',_sans-serif] max-w-[500px] lg:max-w-[600px]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-white">Results,</span>{" "}
              <span className="text-stone-300">Ablations & Rollouts</span>
            </motion.h2>
            <motion.button
              className="bg-white text-black text-base px-7 py-4 flex items-center gap-2 whitespace-nowrap cursor-pointer font-['Inter_Tight',_sans-serif] shrink-0 rounded-[2px]"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "backOut" }}
            >
              View Tables
              <img src={arrow} className="w-3 h-3" alt="" />
            </motion.button>
          </div>

          <motion.div
            className="flex flex-wrap items-center gap-4 lg:gap-8 mt-10 lg:mt-16 w-full"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              className="text-sm font-medium uppercase text-white"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0 }}
            >
              ALL METRICS (5)
            </motion.span>
            <motion.span
              className="text-sm font-medium uppercase text-white/40"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Consistency (3)
            </motion.span>
            <motion.span
              className="text-sm font-medium uppercase text-white/40"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Perceptual (1)
            </motion.span>
            <motion.span
              className="text-sm font-medium uppercase text-white/40"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Trajectory (1)
            </motion.span>
          </motion.div>
          <motion.div
            className="w-full lg:w-[calc(100%+80px)] h-[1px] bg-white/25 mt-6 mb-10 lg:mb-12 origin-left"
            style={{ transformOrigin: "left" }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />

          <div className="flex flex-col w-full lg:w-[calc(100%+80px)]">
            {ITEMS.map((t, index) => (
              <motion.div
                key={t}
                className="flex flex-col cursor-pointer group"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex justify-between items-center pt-6 pb-[20px] px-10 -mx-10 hover:bg-white/5 transition-colors">
                  <span className="text-lg text-white/60 group-hover:text-white transition-colors font-['Inter_Tight',_sans-serif]">
                    {t}
                  </span>
                  <img src={arrow} className="w-3 h-3 brightness-0 invert opacity-100" alt="" />
                </div>
                <motion.div
                  className="w-full h-[1px] bg-white/25"
                  style={{ transformOrigin: "left" }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
