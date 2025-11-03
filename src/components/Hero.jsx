import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const FloatingParticle = ({ i }) => {
  return (
    <motion.div
      key={i}
      className="absolute rounded-full bg-[#00FFC6]/20"
      style={{
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        width: `${Math.random() * 10 + 2}px`,
        height: `${Math.random() * 10 + 2}px`,
      }}
      animate={{
        y: [0, -20, 0],
        opacity: [0.2, 0.8, 0.2],
      }}
      transition={{
        duration: Math.random() * 3 + 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden bg-gradient-to-br from-[#0B0F19] via-[#0d111d] to-[#0B0F19]"
    >
      {/* Enhanced background with particle effect */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_#00FFC6_0%,_transparent_70%)] opacity-20"
        />
        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <FloatingParticle key={i} i={i} />
        ))}
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6"
        >
          Crafting <span className="text-[#00FFC6]">Digital Experiences</span>
          <br /> That Inspire and Perform.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-gray-300 mt-4 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Saya mendesain dan membangun pengalaman web yang memukau, fungsional,
          dan berdampak bagi bisnis.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center z-10"
        >
          <a
            href="#portfolio"
            className="bg-[#00FFC6] text-black px-8 py-4 rounded-xl font-semibold hover:bg-[#2DD4BF] transition-all duration-300 shadow-lg shadow-[#00FFC6]/20 hover:shadow-[#00FFC6]/40 hover:scale-[1.03]"
          >
            Lihat Karya
          </a>
          <a
            href="#contact"
            className="border border-[#00FFC6] px-8 py-4 rounded-xl text-[#00FFC6] hover:bg-[#00FFC6]/10 transition-all duration-300 hover:shadow-lg hover:shadow-[#00FFC6]/20 hover:scale-[1.03]"
          >
            Hubungi Saya
          </a>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-gray-400 text-sm mb-2">Scroll down</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-[#00FFC6] flex justify-center p-1"
        >
          <motion.div 
            className="w-2 h-2 bg-[#00FFC6] rounded-full" 
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
