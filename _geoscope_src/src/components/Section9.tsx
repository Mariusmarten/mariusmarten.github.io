import { motion } from "framer-motion";

export function Section9() {
  const copyWords = "\u00A9 GeoScope Project, ICLR 2025. All rights reserved".split(" ");
  const socialIcons = [
    { src: "./arxiv.svg", alt: "arXiv", label: "arXiv" },
    { src: "./github.svg", alt: "GitHub", label: "GitHub" },
    { src: "./scholar.svg", alt: "Google Scholar", label: "Google Scholar" },
    { src: "./bibtex.svg", alt: "BibTeX", label: "BibTeX" },
  ];

  return (
    <footer id="citation" className="relative z-50 w-full bg-[#1b1b1b] text-white pt-12 pb-8 px-5 lg:pt-16 lg:pb-10 lg:px-10 font-['Inter_Tight',_sans-serif]">
      <motion.div
        className="absolute top-0 left-0 w-full h-[1px] bg-white/20"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        style={{ transformOrigin: "center" }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 lg:gap-10 w-full max-w-[1728px] mx-auto">
        {/* LEFT COLUMN */}
        <div className="col-span-1 lg:col-span-6 flex flex-col justify-between font-['Inter_Tight',_sans-serif]">
          <div className="flex flex-row flex-wrap items-center justify-start lg:justify-between w-full gap-x-6 gap-y-4 opacity-40 mb-12 lg:mb-24">
            {[
              { src: "./nuplan.svg", alt: "nuPlan" },
              { src: "./waymo.svg", alt: "Waymo" },
              { src: "./droidw.svg", alt: "DroidW" },
              { src: "./orbis.svg", alt: "Orbis" },
              { src: "./iclr.svg", alt: "ICLR" },
            ].map((logo, i) => (
              <motion.img
                key={logo.alt}
                src={logo.src}
                alt={logo.alt}
                // Grayscale rendering, NO color inversion, ICLR logo is slightly larger for visual balance
                className={`object-contain shrink min-w-[50px] max-w-[140px] grayscale ${logo.alt === "ICLR" ? "h-[23px] lg:h-[28px]" : "h-5 lg:h-6"}`}
                style={{ filter: "grayscale(100%)" }} // Ensure grayscale, NEVER apply invert filter
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.2, ease: "easeOut" }}
              />
            ))}
          </div>

          <div className="font-['Inter_Tight',_sans-serif]">
            <motion.p
              className="text-sm text-white mb-4 font-['Inter_Tight',_sans-serif]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Find us:
            </motion.p>

            <div className="flex items-center gap-6 mb-8">
              {socialIcons.map((icon, index) => (
                <a key={icon.label} href="#" aria-label={icon.label}>
                  <motion.img
                    src={icon.src}
                    alt={icon.alt}
                    className="h-5 w-5"
                    // Social icons MUST NOT have their colors inverted
                    style={{ filter: "none" }}
                    initial={{ opacity: 0, rotate: -360 }}
                    whileInView={{ opacity: 1, rotate: 0 }}
                    transition={{ duration: 0.7, ease: "backOut", delay: index * 0.1 }}
                  />
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center text-sm text-white/60 font-['Inter_Tight',_sans-serif]">
              {copyWords.map((word, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="mr-[5px]" // Ideal size of normal space
                >
                  {word}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                •{" "}
                <a href="#" className="text-[#A2A2A2] hover:text-white transition-colors underline-offset-4 hover:underline ml-1">
                  Privacy Policy
                </a>
              </motion.span>
            </div>
          </div>
        </div>

        {/* MIDDLE — Mail us */}
        <motion.div
          className="col-span-1 lg:col-span-2 flex flex-col justify-between lg:border-l lg:border-white/20 lg:pl-8 font-['Inter_Tight',_sans-serif]"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div>
            <h3 className="text-3xl font-normal mb-4 font-['Inter_Tight',_sans-serif]">Cite this work</h3>
            <p className="text-neutral-400 text-base leading-relaxed font-['Inter_Tight',_sans-serif]">
              Copy the BibTeX entry to reference this paper in your own work
            </p>
          </div>
          <div className="mt-auto pt-16">
            <a
              href="#"
              className="flex items-center gap-3 text-lg hover:opacity-80 transition-opacity font-['Inter_Tight',_sans-serif]"
            >
              Copy BibTeX
              <img src={`${import.meta.env.BASE_URL}RedArrow.svg`} alt="" className="w-5 h-5 rounded-[3px]" />
            </a>
          </div>
        </motion.div>

        {/* RIGHT — Code & Data */}
        <motion.div
          className="col-span-1 lg:col-span-2 flex flex-col justify-between lg:border-l lg:border-white/20 lg:pl-8 font-['Inter_Tight',_sans-serif]"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <div>
            <h3 className="text-3xl font-normal mb-4 font-['Inter_Tight',_sans-serif]">Code & Data</h3>
            <p className="text-neutral-400 text-base leading-relaxed font-['Inter_Tight',_sans-serif]">
              Explore the implementation, checkpoints and eval scripts
            </p>
          </div>
          <div className="mt-auto pt-16">
            <a
              href="#"
              className="flex items-center gap-3 text-lg hover:opacity-80 transition-opacity font-['Inter_Tight',_sans-serif]"
            >
              View on GitHub
              <img src={`${import.meta.env.BASE_URL}RedArrow.svg`} alt="" className="w-5 h-5 rounded-[3px]" />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
