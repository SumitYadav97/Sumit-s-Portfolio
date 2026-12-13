import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const SPRING = { type: "spring", stiffness: 360, damping: 24 };

export function PillButton({
  children,
  variant = "outline",
  withArrow = false,
  href,
  onClick,
  type = "button",
  className = "",
}) {
  const variantClass =
    variant === "dark"
      ? "pill--dark"
      : variant === "ghost"
        ? "pill--ghost"
        : "pill--outline";

  const classes = `pill ${variantClass} ${withArrow ? "pill--arrow" : ""} ${className}`.trim();

  const content = (
    <span className="pill__in">
      {children}
      {withArrow && (
        <motion.span
          className="pill__badge"
          variants={{
            rest: { x: 0 },
            hover: { x: 3 },
          }}
          transition={SPRING}
        >
          <ArrowRight size={16} strokeWidth={2.1} aria-hidden="true" />
        </motion.span>
      )}
    </span>
  );

  if (href) {
    return (
      <motion.a
        className={classes}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        initial="rest"
        whileHover="hover"
        whileTap={{ scale: 0.97 }}
        variants={{ rest: { y: 0 }, hover: { y: -2 } }}
        transition={SPRING}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      variants={{ rest: { y: 0 }, hover: { y: -2 } }}
      transition={SPRING}
    >
      {content}
    </motion.button>
  );
}
