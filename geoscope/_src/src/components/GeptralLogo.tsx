import { useState } from "react";
import { motion } from "framer-motion";

const LETTERS = ["G", "e", "p", "t", "r", "a", "l"];

function HoverLetter({ char }: { char: string }) {
  const [weight, setWeight] = useState(900);

  return (
    <motion.span
      className="inline-block"
      animate={{ fontWeight: weight }}
      transition={{ duration: 0.3 }}
      onMouseMove={(e) => {
        if (e.movementX > 0) setWeight(200);
        else if (e.movementX < 0) setWeight(900);
      }}
    >
      {char}
    </motion.span>
  );
}

export function GeptralLogo({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      {LETTERS.map((char, i) => (
        <HoverLetter key={i} char={char} />
      ))}
    </span>
  );
}
