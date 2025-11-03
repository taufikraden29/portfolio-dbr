import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

export default function Portfolio() {
  const programProjects = [
    {
      title: "Fintrack App",
      desc: "React Native + Supabase",
      img: "https://via.placeholder.com/600x800",
      category: "Mobile App"
    },
    {
      title: "Analytics Dashboard",
      desc: "React + Tailwind + Chart.js",
      img: "https://via.placeholder.com/600x400",
      category: "Web App"
    },
    {
      title: "Startup Landing",
      desc: "Next.js + Framer Motion",
      img: "https://via.placeholder.com/600x600",
      category: "Landing Page"
    },
  ];

  const designProjects = [
    {
      title: "Mobile Banking Redesign",
      desc: "Figma + User Flow + Prototype",
      img: "https://via.placeholder.com/600x750",
      category: "UI/UX Design"
    },
    {
      title: "E-Commerce UI Kit",
      desc: "Figma + Design System",
      img: "https://via.placeholder.com/600x500",
      category: "UI Design"
    },
    {
      title: "Travel App Concept",
      desc: "UI/UX Exploration + Animation",
      img: "https://via.placeholder.com/600x700",
      category: "Concept Design"
    },
  ];

  return (
    <section id="portfolio" className="max-w-7xl mx-auto px-6 py-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#00FFC6] mb-3">
          Portfolio Unggulan
        </h2>
        <div className="h-1 w-20 bg-[#00FFC6] rounded-full mx-auto mb-6"></div>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Koleksi hasil karya terbaik saya di bidang{" "}
          <span className="text-[#00FFC6]">pemrograman</span> dan{" "}
          <span className="text-[#00FFC6]">desain UI/UX</span>, yang berfokus
          pada pengalaman pengguna dan performa digital.
        </p>
      </motion.div>

      {/* Section Program */}
      <div className="mb-16">
        <div className="flex items-center mb-8">
          <div className="h-1 w-12 bg-[#00FFC6] mr-3"></div>
          <h3 className="text-2xl font-semibold text-[#00FFC6]">Project Program</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programProjects.map((p, i) => (
            <ProjectCard key={i} project={p} index={i} type="program" />
          ))}
        </div>
      </div>

      {/* Section Design */}
      <div>
        <div className="flex items-center mb-8">
          <div className="h-1 w-12 bg-[#00FFC6] mr-3"></div>
          <h3 className="text-2xl font-semibold text-[#00FFC6]">Project Design</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {designProjects.map((p, i) => (
            <ProjectCard key={i} project={p} index={i} type="design" />
          ))}
        </div>
      </div>
    </section>
  );
}
