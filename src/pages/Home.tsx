import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import About from "@/components/about/About";
import Services from "@/components/services/Services";
import Contact from "@/components/contact/Contact";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import project1 from "@/assets/project-1.png";
import project2 from "@/assets/project-2.png";
import project4 from "@/assets/project-4.png";

const Home = () => {
  const galleryRef = useRef(null);
  const isGalleryInView = useInView(galleryRef, { once: true, margin: "-50px" });

  return (
    <Layout>
      <Hero />
      <section className="py-16 sm:py-24 md:py-32 lg:py-40 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div ref={galleryRef}>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isGalleryInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="text-label text-taupe block mb-4 sm:mb-8"
            >
              Selected Work
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isGalleryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-editorial text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground mb-4 sm:mb-6"
            >
              A portfolio of craft
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isGalleryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="body-refined text-base sm:text-lg text-muted-foreground max-w-2xl mb-8 sm:mb-12"
            >
              Each project represents our commitment to exceptional craftsmanship, attention to detail, and the pursuit of perfection in every space we create.
            </motion.p>

            {/* Gallery grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
              {[
                { src: project2, alt: "Luxury renovation design" },
                { src: project1, alt: "Renovation project showcase" },
                { src: project4, alt: "Custom renovation work" },
              ].map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isGalleryInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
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
              animate={isGalleryInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex justify-center"
            >
              <Link
                to="/projects"
                className="text-label text-foreground hover:text-oak transition-colors duration-300 inline-flex items-center gap-2 sm:gap-3 group text-sm sm:text-base"
              >
                <span className="w-6 sm:w-8 h-px bg-oak group-hover:w-10 sm:group-hover:w-12 transition-all duration-300" />
                View All Projects
                <span className="w-6 sm:w-8 h-px bg-oak group-hover:w-10 sm:group-hover:w-12 transition-all duration-300" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      <About />
      <Services />
      <Contact />
    </Layout>
  );
};

export default Home;
