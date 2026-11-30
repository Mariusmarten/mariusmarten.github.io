import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "method", label: "Offline SLAM" },
  { id: "components", label: "Online Rendering" },
  { id: "results", label: "Results" },
  { id: "citation", label: "Citation" },
];

export function SideNav() {
  const [activeId, setActiveId] = useState(NAV_ITEMS[0].id);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("overview");
    if (!hero) return;
    const heroObserver = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { rootMargin: "-64px 0px 0px 0px", threshold: 0 }
    );
    heroObserver.observe(hero);
    return () => heroObserver.disconnect();
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <AnimatePresence>
      {pastHero && (
        <motion.nav
          aria-label="Section navigation"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-x-0 top-5 z-50 hidden justify-center lg:flex"
        >
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/60 p-1.5 shadow-lg backdrop-blur-md">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  className="relative px-4 py-2 text-xs font-semibold uppercase tracking-wide"
                >
                  {isActive && (
                    <motion.span
                      layoutId="pillnav-active"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors duration-300 ${
                      isActive ? "text-black" : "text-white/50 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
