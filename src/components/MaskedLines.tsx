import { motion } from "framer-motion";
import type { ReactNode } from "react";

type MaskedLinesProps = {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  as?: "h1" | "div" | "p";
};

export function MaskedLines({
  lines,
  className = "",
  delay = 0.2,
  as = "div",
}: MaskedLinesProps) {
  const Tag = as;

  return (
    <Tag className={`masked-lines ${className}`.trim()}>
      {lines.map((line, index) => (
        <span className="masked-lines__line" key={index}>
          <motion.span
            className="masked-lines__inner"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 1.05,
              ease: [0.22, 1, 0.36, 1],
              delay: delay + index * 0.14,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
