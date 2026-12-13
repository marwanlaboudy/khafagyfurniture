import type { Transition } from "framer-motion";

export const SHARED_SPRING: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 28,
};

export const SHARED_EASE: Transition = {
  duration: 0.5,
  ease: [0.22, 1, 0.36, 1],
};
