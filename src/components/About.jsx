import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-6 py-24"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#00FFC6] mb-2">Tentang Saya</h2>
            <div className="h-1 w-20 bg-[#00FFC6] rounded-full"></div>
          </div>
          
          <p className="text-gray-300 leading-relaxed">
            Saya seorang{" "}
            <span className="text-[#00FFC6] font-semibold">
              UI/UX Designer & Frontend Developer
            </span>{" "}
            yang fokus menciptakan antarmuka intuitif dan efisien. Setiap desain
            saya berangkat dari riset pengguna dan strategi bisnis.
          </p>
          
          <p className="text-gray-300 leading-relaxed">
            Dengan pengalaman lebih dari 3 tahun di bidang digital product design,
            saya menggabungkan estetika, teknologi, dan data untuk menciptakan
            solusi yang berdampak dan meningkatkan pengalaman pengguna.
          </p>
          
          <div className="pt-4">
            <h3 className="text-xl font-semibold text-white mb-3">Keahlian Saya</h3>
            <div className="flex flex-wrap gap-2">
              {['UI/UX Design', 'React', 'Tailwind CSS', 'Figma', 'Responsive Design', 'Animation'].map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * i }}
                  viewport={{ once: true }}
                  className="px-4 py-2 bg-gray-800/50 border border-[#00FFC6]/30 text-[#00FFC6] rounded-full text-sm"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Enhanced background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#00FFC6]/20 to-transparent rounded-3xl blur-2xl scale-110" />
          
          {/* Profile image container */}
          <div className="relative overflow-hidden rounded-3xl border border-[#00FFC6]/20 shadow-2xl shadow-[#00FFC6]/10">
            <img
              src="../../public/me.png"
              alt="Profile"
              className="w-full h-auto object-cover"
            />
          </div>
          
          {/* Decorative elements */}
          <motion.div 
            className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#00FFC6]/20 rounded-full blur-xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div 
            className="absolute -top-6 -right-6 w-16 h-16 bg-[#00FFC6]/30 rounded-full blur-lg"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
