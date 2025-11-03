import { motion } from "framer-motion";

export default function Career() {
  const items = [
    {
      title: "UI/UX Designer",
      company: "PT Kreatif Digital",
      period: "2022 - Sekarang",
      desc: "Mendesain platform web dan aplikasi dengan pendekatan human-centered design. Membangun sistem desain konsisten untuk produk digital.",
    },
    {
      title: "Frontend Developer",
      company: "Freelancer",
      period: "2020 - 2022",
      desc: "Mengembangkan website interaktif untuk klien startup dengan React dan TailwindCSS. Mengintegrasikan animasi untuk pengalaman pengguna yang menarik.",
    },
  ];

  return (
    <section id="career" className="max-w-4xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#00FFC6] mb-3">
          Perjalanan Karier
        </h2>
        <div className="h-1 w-20 bg-[#00FFC6] rounded-full mx-auto"></div>
      </motion.div>
      
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-[#00FFC6]/50 to-transparent"></div>
        
        <div className="space-y-12 pl-12">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-14 top-2 w-8 h-8 bg-gradient-to-r from-[#00FFC6] to-[#00C2FF] rounded-full flex items-center justify-center shadow-lg shadow-[#00FFC6]/30">
                <div className="w-3 h-3 bg-[#0B0F19] rounded-full"></div>
              </div>
              
              <div className="bg-gray-800/30 border border-[#00FFC6]/20 rounded-2xl p-6 hover:border-[#00FFC6]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#00FFC6]/10">
                <div className="flex flex-wrap justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <span className="px-3 py-1 bg-[#00FFC6]/10 text-[#00FFC6] rounded-full text-sm font-medium">
                    {item.period}
                  </span>
                </div>
                <p className="text-[#00FFC6] font-medium mb-3">{item.company}</p>
                <p className="text-gray-300">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
