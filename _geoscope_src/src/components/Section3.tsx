import { motion } from "framer-motion";

const filters = [
  {
    title: "Disparity filter",
    list: ["Discards points with low source disparity", "or depth beyond a max threshold"],
  },
  {
    title: "Uncertainty filter",
    list: ["Removes points whose source pixel has", "tracking uncertainty above threshold"],
  },
  {
    title: "Multi-view geometric filter",
    list: ["Keeps points that reproject consistently", "into several other keyframes"],
  },
  {
    title: "Multi-view photometric filter",
    list: ["Keeps points whose reprojected color agrees", "with several other frames"],
  },
  {
    title: "Voxel outlier filter",
    list: ["Removes isolated points with too few", "neighbors within a local voxel"],
  },
];

export function Section3() {
  return (
    <section id="components" className="w-full bg-[#1b1b1b] text-white px-5 py-20 lg:px-10 lg:py-32 font-['Inter_Tight',_sans-serif]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
        {/* LEFT — 4 cols */}
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-4">
          <motion.span
            className="text-white text-[18px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            03 — Online Rendering
          </motion.span>
          <motion.p
            className="text-[#888888] text-base leading-relaxed max-w-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            Five filters suppress unreliable geometry from dynamic objects,
            occlusions, and mismatched correspondences — reducing erroneous
            reprojections and stabilizing the rendering stage that follows.
          </motion.p>
        </div>

        {/* RIGHT — 8 cols, grid of filters */}
        <div className="col-span-1 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
          {filters.map((f, i) => (
            <div key={f.title} className="flex flex-col border-t border-white/15 pt-[10px]">
              <motion.h3
                className="text-xl lg:text-2xl font-normal mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              >
                {f.title}
              </motion.h3>
              <div className="flex flex-col gap-[3px]">
                {f.list.map((li, j) => (
                  <motion.span
                    key={li}
                    className="text-[#888888] text-sm"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: i * 0.1 + 0.1 + j * 0.06, ease: "easeOut" }}
                  >
                    {li}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
