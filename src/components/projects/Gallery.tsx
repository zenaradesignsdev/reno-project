import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import project1 from "@/assets/project-1.png";
import project2 from "@/assets/project-2.png";
import project3 from "@/assets/project-3.png";

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const projects = [
    { src: project1, alt: "Renovation project showcase" },
    { src: project2, alt: "Luxury renovation design" },
    { src: project3, alt: "Custom renovation work" },
  ];

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-card">
      <div className="container mx-auto px-6 lg:px-12">
        <div ref={ref}>

          {/* Gallery grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                className="image-reveal aspect-[4/3]"
              >
                <img
                  src={project.src}
                  alt={project.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>

          {/* View All Projects Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex justify-center"
          >
            <button className="text-label text-foreground hover:text-oak transition-colors duration-300 inline-flex items-center gap-3 group">
              <span className="w-8 h-px bg-oak group-hover:w-12 transition-all duration-300" />
              View All Projects
              <span className="w-8 h-px bg-oak group-hover:w-12 transition-all duration-300" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;