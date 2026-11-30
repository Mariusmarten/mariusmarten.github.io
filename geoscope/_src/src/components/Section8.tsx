import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, useMemo } from "react";

function AnimatedWords({ text, className, delayStart = 0, stagger = 0.06 }:
  { text: string; className?: string; delayStart?: number; stagger?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span className="inline-block"
            initial={{ y: "100%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: delayStart + i * stagger, ease: [0.25, 1, 0.5, 1] }}>
            {word}{i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

const INITIAL_STATES = [
  { width: "22%", y: 160, opacity: 1, marginRight: "40px", height: "320px" },
  { width: "28%", y: -20, opacity: 1, marginRight: "40px", height: "420px" },
  { width: "22%", y: 0,   opacity: 1, marginRight: "40px", height: "320px" },
  { width: "18%", y: 40,  opacity: 1, marginRight: "40px", height: "300px" },
  { width: "0%",  y: 40,  opacity: 0, marginRight: "0px",  height: "300px" },
  { width: "0%",  y: 40,  opacity: 0, marginRight: "0px",  height: "300px" },
];

const WHILE_IN_VIEW_STATES = [
  { width: ["22%", "22%", "0%"], opacity: [1,1,0], marginRight: ["40px","40px","0px"], height: ["320px","320px","320px"] },
  { width: ["28%", "28%", "22%"], y: [-20,-20,140], height: ["420px","420px","320px"] },
  { width: ["22%", "22%", "28%"], y: [0,0,-75], height: ["320px","320px","420px"] },
  { width: ["18%", "18%", "22%"], height: ["300px","300px","450px"], y: [40,40,-15] },
  { width: ["0%",  "0%",  "24%"], height: ["300px","300px","300px"], opacity: [0,0,1] },
  { width: "0%", height: "300px", y: 40, opacity: 0, marginRight: "0px" },
];

const FINAL_SLOTS = [
  { width: "0%",  y: 160, opacity: 0, marginRight: "0px",  height: "320px" },
  { width: "22%", y: 140, opacity: 1, marginRight: "40px", height: "320px" },
  { width: "28%", y: -75, opacity: 1, marginRight: "40px", height: "420px" },
  { width: "22%", y: -15, opacity: 1, marginRight: "40px", height: "450px" },
  { width: "24%", y: 40,  opacity: 1, marginRight: "0px",  height: "300px" },
  { width: "0%",  y: 40,  opacity: 0, marginRight: "0px",  height: "300px" },
];

const IMG_CLASS = "w-full h-full object-cover rounded-[1px] pointer-events-none";

const INITIAL_CARDS = [
  { id: "c0", src: "./paper/pipeline/rgb_00050.jpg",         alt: "Monocular input frame" },
  { id: "c1", src: "./paper/pipeline/depth_1.jpg",           alt: "Predicted depth" },
  { id: "c2", src: "./paper/pipeline/uncertainty_1.jpg",     alt: "Predicted uncertainty" },
  { id: "c3", src: "./paper/pipeline/pointcloud_topdown.jpg", alt: "SLAM point cloud" },
  { id: "c4", src: "./paper/pipeline/rendered_00050.jpg",    alt: "Prospective render" },
  { id: "c5", src: "./paper/pipeline/rollout_00050.jpg",     alt: "Generated rollout" },
];

export function Section8() {
  const collageRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [shift, setShift] = useState(0);

  const CURSOR_SIZE = 130;
  const mx = useMotionValue(-9999);
  const my = useMotionValue(-9999);
  const sx = useSpring(mx, { stiffness: 400, damping: 40, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 400, damping: 40, mass: 0.5 });

  const isDesktop = () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

  const handleCardPointerMove = (e: React.PointerEvent) => {
    if (!isDesktop()) return;
    mx.set(e.clientX - CURSOR_SIZE / 2);
    my.set(e.clientY - CURSOR_SIZE / 2);
  };
  const handleCardPointerEnter = (e: React.PointerEvent) => {
    if (!isDesktop()) return;
    mx.jump(e.clientX - CURSOR_SIZE / 2);
    my.jump(e.clientY - CURSOR_SIZE / 2);
    setIsHovering(true);
  };
  const handleCardPointerLeave = () => setIsHovering(false);

  const visibleCards = useMemo(() => {
    const cards = [...INITIAL_CARDS];
    const normalizedShift = ((shift % 6) + 6) % 6;
    return [...cards.slice(normalizedShift), ...cards.slice(0, normalizedShift)];
  }, [shift]);

  const handleDragEnd = (_e: any, { offset }: any) => {
    const swipeThreshold = 50;
    if (offset.x < -swipeThreshold) setShift((p) => p + 1);
    else if (offset.x > swipeThreshold) setShift((p) => p - 1);
  };

  const mobileCards = [
    { src: "./paper/pipeline/rgb_00050.jpg",      alt: "Monocular input frame" },
    { src: "./paper/pipeline/depth_1.jpg",        alt: "Predicted depth" },
    { src: "./paper/pipeline/pointcloud_topdown.jpg", alt: "SLAM point cloud" },
    { src: "./paper/pipeline/rollout_00050.jpg",  alt: "Generated rollout" },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#1b1b1b] px-5 pt-16 pb-20 font-['Inter_Tight',_sans-serif] font-light text-white lg:px-10 lg:pt-24 lg:pb-32">
      <div className="relative z-20 flex w-full flex-col items-start gap-6 lg:flex-row lg:justify-between lg:gap-10">
        <h2 className="flex flex-col text-[40px] leading-[1.05] font-light sm:text-5xl lg:text-[81px] lg:leading-[85px] lg:max-w-[900px]">
          <span className="whitespace-nowrap"><AnimatedWords text="Geometry &" /></span>
          <span className="whitespace-nowrap">
            <AnimatedWords text="generation" delayStart={0.18} />{" "}
            <span className="opacity-50"><AnimatedWords text="combined" delayStart={0.3} /></span>
          </span>
        </h2>
        <p className="text-left text-base font-light leading-6 bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent lg:mt-4 lg:text-right lg:text-xl lg:leading-7">
          <AnimatedWords text="A single forward pass estimates depth" delayStart={0.2} stagger={0.04} /><br />
          <AnimatedWords text="and uncertainty, fuses them into a live" delayStart={0.4} stagger={0.04} /><br />
          <AnimatedWords text="SLAM point cloud, then renders forward." delayStart={0.55} stagger={0.04} />
        </p>
      </div>

      {/* MOBILE / TABLET — 2x2 grid */}
      <div className="mt-10 grid grid-cols-2 gap-4 lg:hidden">
        {mobileCards.map((c) => (
          <motion.div key={c.alt}
            className="w-full aspect-square overflow-hidden rounded-[2px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}>
            <img src={c.src} alt={c.alt} className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>

      {/* DESKTOP COLLAGE */}
      <div className="relative hidden lg:block" ref={collageRef}>
        <motion.div
          className="relative z-10 mt-[-22px] flex w-full flex-row items-center justify-between cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.05}
          onDragEnd={handleDragEnd}
          onPointerMove={handleCardPointerMove}>
          {visibleCards.map((card, index) => {
            const isInitial = shift === 0;
            return (
              <motion.div key={card.id}
                className="overflow-hidden shrink-0"
                onPointerEnter={handleCardPointerEnter}
                onPointerLeave={handleCardPointerLeave}
                initial={isInitial ? INITIAL_STATES[index] : false}
                whileInView={isInitial ? WHILE_IN_VIEW_STATES[index] : undefined}
                animate={!isInitial ? FINAL_SLOTS[index] : undefined}
                viewport={{ once: true }}
                transition={isInitial
                  ? { duration: 2.5, times: [0, 0.3, 1], ease: "easeInOut" }
                  : { duration: 0.8, ease: "easeInOut" }}>
                <img src={card.src} alt={card.alt} className={IMG_CLASS} />
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="fixed top-0 left-0 z-50 hidden lg:flex items-center justify-center w-[130px] h-[130px] rounded-full bg-white/10 backdrop-blur-md shadow-2xl border border-white/20 pointer-events-none"
          style={{ x: sx, y: sy }}
          animate={{ opacity: isHovering ? 1 : 0, scale: isHovering ? 1 : 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}>
          <img src={`${import.meta.env.BASE_URL}Arrow45.svg`} className="w-[40px] h-[40px] brightness-0 invert" alt="" />
        </motion.div>
      </div>

      <div className="relative z-20 mt-10 flex w-full lg:mt-16 lg:translate-y-[-96px]">
        <div className="hidden lg:block lg:w-[22%]" />
        <p className="w-full text-[26px] font-light leading-[1.1] bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent sm:text-3xl lg:ml-[40px] lg:w-[75%] lg:text-[48px] lg:leading-[54px] lg:whitespace-nowrap">
          <AnimatedWords text="The prospective render anchors" /><br />
          <AnimatedWords text="generation to real-world geometry" delayStart={0.25} />
        </p>
      </div>
    </section>
  );
}
