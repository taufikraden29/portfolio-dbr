import { motion } from "framer-motion";

const ProjectCard = ({ project, index, type = "program" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-2xl cursor-pointer group bg-gray-800/30 border border-[#00FFC6]/20 hover:border-[#00FFC6]/40 transition-all duration-300 hover:shadow-xl hover:shadow-[#00FFC6]/10"
    >
      <div className="relative overflow-hidden">
        <img
          src={project.img}
          alt={project.title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <span className="text-xs text-[#00FFC6] font-medium mb-2">{project.category}</span>
          <h3 className="text-lg font-bold text-white mb-1">{project.title}</h3>
          <p className="text-sm text-gray-300">{project.desc}</p>
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-center">
          <span className="text-[#00FFC6] text-sm font-medium">{project.category}</span>
          <motion.div 
            className="text-[#00FFC6] text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            whileHover={{ x: 5 }}
          >
            →
          </motion.div>
        </div>
        <h3 className="text-lg font-bold text-white my-2">{project.title}</h3>
        <p className="text-gray-400 text-sm">{project.desc}</p>
      </div>
    </motion.div>
  );
};

export default ProjectCard;