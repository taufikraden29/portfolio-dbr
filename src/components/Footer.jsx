import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0B0F19] to-[#0a0e17] border-t border-[#00FFC6]/20 text-center py-12 relative overflow-hidden" role="contentinfo">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-48 h-48 bg-[#00FFC6]/5 rounded-full blur-2xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            <a 
              href="mailto:example@email.com" 
              className="text-gray-400 hover:text-[#00FFC6] transition-colors duration-300 flex items-center"
              aria-label="Kirim email"
            >
              <span className="mr-2" aria-hidden="true">📧</span> 
              <span className="sr-only">Email: </span>
              <span>example@email.com</span>
            </a>
            <a 
              href="https://linkedin.com/in/yourprofile" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#00FFC6] transition-colors duration-300 flex items-center"
              aria-label="Kunjungi profil LinkedIn"
            >
              <span className="mr-2" aria-hidden="true">💼</span>
              <span className="sr-only">LinkedIn: </span>
              <span>LinkedIn</span>
            </a>
            <a 
              href="https://github.com/yourprofile" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#00FFC6] transition-colors duration-300 flex items-center"
              aria-label="Kunjungi profil GitHub"
            >
              <span className="mr-2" aria-hidden="true">💻</span>
              <span className="sr-only">GitHub: </span>
              <span>GitHub</span>
            </a>
          </div>
          
          <div className="border-t border-[#00FFC6]/20 pt-8">
            <p className="text-gray-400 text-sm">
              © 2025 dbRaden. Dibangun dengan ❤️ React, Tailwind & Framer Motion.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
