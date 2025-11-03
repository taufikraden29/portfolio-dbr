import { motion } from "framer-motion";

export default function Education() {
  const educationItems = [
    {
      degree: "Sarjana Teknik Informatika",
      school: "Universitas Teknologi Indonesia",
      period: "2018 - 2022",
      description: "Fokus pada pengembangan perangkat lunak dan desain antarmuka pengguna.",
    },
    {
      degree: "Sertifikasi UI/UX Design",
      school: "Dicoding Indonesia",
      period: "2021",
      description: "Menguasai prinsip desain, penelitian pengguna, dan pembuatan prototipe.",
    },
  ];

  return (
    <section id="education" className="max-w-4xl mx-auto px-6 py-20">
      <motion.h2 
        className="text-3xl font-bold text-center text-[#00FFC6] mb-10"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        Pendidikan
      </motion.h2>
      <div className="relative border-l border-[#00FFC6]/40 pl-8">
        {educationItems.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <div className="absolute -left-3 w-6 h-6 bg-[#00FFC6] rounded-full" />
            <h3 className="font-semibold text-white text-xl">{item.degree}</h3>
            <div className="flex flex-wrap justify-between items-center mt-1">
              <p className="text-[#00FFC6] font-medium">{item.school}</p>
              <span className="text-sm text-gray-400 bg-gray-800/50 px-3 py-1 rounded-full">{item.period}</span>
            </div>
            <p className="text-gray-300 mt-2">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}