import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const sections = [
    { id: "hero", label: "Home" },
    { id: "about", label: "Tentang" },
    { id: "education", label: "Pendidikan" },
    { id: "career", label: "Karier" },
    { id: "portfolio", label: "Portfolio" },
    { id: "contact", label: "Kontak" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);
      
      sections.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.offsetTop - 120;
          const bottom = top + el.offsetHeight;
          if (scrollY >= top && scrollY < bottom) setActive(sec.id);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-[#0B0F19]/90 backdrop-blur-lg border-b border-[#00FFC6]/20 py-3 shadow-xl shadow-[#00FFC6]/10" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
        <motion.a
          href="#hero"
          className="text-[#00FFC6] font-bold text-xl tracking-wide flex items-center"
          whileHover={{ scale: 1.05 }}
        >
          <span className="mr-2">🚀</span> dbRaden
        </motion.a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          {sections.map((s) => (
            <li key={s.id}>
              <motion.a
                href={`#${s.id}`}
                className={`${
                  active === s.id
                    ? "text-[#00FFC6] font-bold border-b-2 border-[#00FFC6]"
                    : "text-gray-300 hover:text-[#00FFC6]"
                } pb-1 transition-colors duration-300`}
                whileHover={{ y: -2 }}
              >
                {s.label}
              </motion.a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#00FFC6] text-2xl p-2"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? (
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              ✕
            </motion.div>
          ) : (
            <motion.div
              initial={{ rotate: 90 }}
              animate={{ rotate: 0 }}
              transition={{ duration: 0.2 }}
            >
              ≡
            </motion.div>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[#0B0F19]/95 backdrop-blur-lg border-t border-[#00FFC6]/20"
        >
          <ul className="flex flex-col items-center py-6 space-y-6">
            {sections.map((s) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <a
                  href={`#${s.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`${
                    active === s.id
                      ? "text-[#00FFC6] font-bold text-lg"
                      : "text-gray-300 text-lg"
                  } hover:text-[#00FFC6] transition-colors duration-300`}
                >
                  {s.label}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
}
