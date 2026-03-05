import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import project1 from "@/assets/project-1.png";
import project2 from "@/assets/project-2.png";
import project3 from "@/assets/project-3.png";
import project4 from "@/assets/project-4.png";
import project5 from "@/assets/project-5.png";

const projects = [
  {
    src: project5,
    title: "Residential Renovation",
    description: "A comprehensive home renovation project that transformed multiple spaces. This work showcases our expertise in project management and attention to every detail.",
  },
  {
    src: project2,
    title: "Luxury Bathroom Design",
    description: "A sophisticated bathroom renovation with high-end fixtures, custom millwork, and thoughtful lighting design. Every element was carefully selected to create a spa-like retreat.",
  },
  {
    src: project4,
    title: "Modern Deck Renovation",
    description: "A stunning backyard deck transformation that extends the living space outdoors. Featuring premium materials and thoughtful design that complements the home's architecture.",
  },
  {
    src: project3,
    title: "Custom Living Space",
    description: "An open-concept living area featuring built-in storage solutions and bespoke woodwork. This project demonstrates our ability to seamlessly blend form and function.",
  },
  {
    src: project1,
    title: "Modern Kitchen Renovation",
    description: "A complete kitchen transformation featuring custom cabinetry, premium appliances, and elegant finishes. This project showcases our attention to detail and commitment to creating functional yet beautiful spaces.",
  },
];

const Work = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <Layout>
      <div className="pt-24 sm:pt-32 pb-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center border-b border-oak/30 pb-12 mb-16 sm:mb-20"
          >
            <span className="text-label text-taupe block mb-4">Our Portfolio</span>
            <h1 className="heading-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 sm:mb-6">
              Showcasing Excellence
            </h1>
            <p className="body-refined text-base sm:text-lg text-muted-foreground">
              Each project represents our commitment to craftsmanship, attention to detail, and the pursuit of perfection in every space we create.
            </p>
          </motion.div>

          {/* Projects */}
          <div ref={containerRef} className="space-y-24 sm:space-y-32 md:space-y-40">
            {projects.map((project, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  className={`grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center ${
                    !isEven ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  {/* Image */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: index * 0.15 + 0.2 }}
                    className={`image-reveal aspect-[4/3] ${!isEven ? "lg:col-start-2" : ""}`}
                  >
                    <img
                      src={project.src}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  {/* Description */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: index * 0.15 + 0.3 }}
                    className={`${!isEven ? "lg:col-start-1 lg:row-start-1" : ""}`}
                  >
                    <span className="text-label text-oak block mb-3">
                      Project {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="heading-editorial text-2xl sm:text-3xl md:text-4xl text-foreground mb-4 sm:mb-6">
                      {project.title}
                    </h2>
                    <p className="body-refined text-base sm:text-lg text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Work;
