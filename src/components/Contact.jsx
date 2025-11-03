import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="px-6 py-24 bg-gradient-to-br from-[#0B0F19] to-[#111827] relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#00FFC6]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-[#00C2FF]/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#00FFC6] mb-3">
            Mari Kolaborasi
          </h2>
          <div className="h-1 w-20 bg-[#00FFC6] rounded-full mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Ceritakan ide Anda. Saya siap bantu wujudkan menjadi pengalaman
            digital yang luar biasa.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-gray-800/30 border border-[#00FFC6]/20 rounded-3xl shadow-2xl shadow-[#00FFC6]/10 p-8 md:p-12 backdrop-blur-sm"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">Nama <span className="text-red-400">*</span></label>
                <input
                  type="text"
                  id="name"
                  placeholder="Nama lengkap Anda"
                  required
                  className="w-full p-4 rounded-xl bg-gray-900/50 border border-[#00FFC6]/30 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00FFC6] focus:border-transparent transition-all duration-300"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2">Email <span className="text-red-400">*</span></label>
                <input
                  type="email"
                  id="email"
                  placeholder="email@domain.com"
                  required
                  className="w-full p-4 rounded-xl bg-gray-900/50 border border-[#00FFC6]/30 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00FFC6] focus:border-transparent transition-all duration-300"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="subject" className="block text-gray-300 mb-2">Subjek <span className="text-red-400">*</span></label>
              <input
                type="text"
                id="subject"
                placeholder="Apa yang ingin Anda bicarakan?"
                required
                className="w-full p-4 rounded-xl bg-gray-900/50 border border-[#00FFC6]/30 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00FFC6] focus:border-transparent transition-all duration-300"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-gray-300 mb-2">Pesan <span className="text-red-400">*</span></label>
              <textarea
                id="message"
                placeholder="Jelaskan ide atau proyek Anda..."
                rows="5"
                required
                className="w-full p-4 rounded-xl bg-gray-900/50 border border-[#00FFC6]/30 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00FFC6] focus:border-transparent transition-all duration-300 resize-none"
              />
            </div>
            
            <div className="pt-4">
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-[#00FFC6] to-[#00C2FF] text-black px-8 py-4 rounded-xl font-bold hover:from-[#2DD4BF] hover:to-[#00A8E8] transition-all duration-300 shadow-lg shadow-[#00FFC6]/30 hover:shadow-[#00FFC6]/50"
              >
                Kirim Pesan
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
