import { useEffect } from "react";
import { useAnimation, useInView } from "framer-motion";

export default function useReveal(ref) {
  const controls = useAnimation();
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  return controls;
}
