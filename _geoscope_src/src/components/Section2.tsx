import { motion } from "framer-motion";

export function Section2() {
  return (
    <section className="relative w-full overflow-hidden bg-[#1b1b1b] px-5 pt-16 pb-20 font-['Inter_Tight',_sans-serif] font-light text-white lg:px-10 lg:pt-24 lg:pb-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8">
        <div className="col-span-1 lg:col-span-3">
          <motion.span
            className="text-white text-[18px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Overview
          </motion.span>
        </div>

        <motion.p
          className="col-span-1 lg:col-span-9 text-[24px] leading-[1.35] font-light bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent sm:text-3xl lg:text-[34px] lg:leading-[1.4]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
        >
          Driving world models can generate visually compelling futures, but
          they often drift from the true geometry of a scene over long
          horizons. GeoScope turns a single monocular video into a live SLAM
          reconstruction — dense depth, per-pixel uncertainty, and a fused
          point cloud — then renders that reconstruction forward to the
          model's target viewpoint. The result is a prospective geometric
          anchor that conditions a frozen, pre-trained flow-matching world
          model with no retraining, cutting long-horizon FVD from 501.3 to
          188.4 on nuPlan and from 244.4 to 153.9 on Waymo.
        </motion.p>
      </div>
    </section>
  );
}


