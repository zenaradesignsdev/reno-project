import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center" ref={ref}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-taupe block mb-4 sm:mb-8"
          >
            Philosophy
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="heading-editorial text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 sm:mb-10 text-balance px-2"
          >
            We believe in the quiet power of exceptional craftsmanship
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="body-refined text-muted-foreground space-y-4 sm:space-y-6 text-base sm:text-lg px-2"
          >
            <p>
              Every space we create begins with an understanding that true luxury lies in the details — 
              the precision of a joint, the warmth of hand-selected wood, the way light meets surface.
            </p>
            <p>
              Serving discerning homeowners across the Greater Toronto Area, we craft bespoke kitchens 
              and custom millwork that become the quiet foundation of refined living. Each piece is 
              made to measure, designed to endure, and finished to the standards of those who 
              appreciate the difference between built and crafted.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 sm:mt-16 pt-12 sm:pt-16 border-t border-oak/30"
          >
            <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 text-center">
              <div>
                <span className="heading-editorial text-2xl sm:text-3xl md:text-4xl text-oak block mb-1 sm:mb-2">15+</span>
                <span className="text-label text-taupe text-xs sm:text-sm">Years</span>
              </div>
              <div>
                <span className="heading-editorial text-2xl sm:text-3xl md:text-4xl text-oak block mb-1 sm:mb-2">200+</span>
                <span className="text-label text-taupe text-xs sm:text-sm">Projects</span>
              </div>
              <div>
                <span className="heading-editorial text-2xl sm:text-3xl md:text-4xl text-oak block mb-1 sm:mb-2">GTA</span>
                <span className="text-label text-taupe text-xs sm:text-sm">Based</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
