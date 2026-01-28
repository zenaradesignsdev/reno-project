import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 lg:py-40 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto" ref={ref}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-muted-foreground block mb-8"
          >
            Philosophy
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="heading-editorial text-3xl md:text-4xl lg:text-5xl text-foreground mb-10 text-balance"
          >
            We believe in the quiet power of exceptional craftsmanship
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="body-refined text-muted-foreground space-y-6 text-lg"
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
            className="mt-16 pt-16 border-t border-border"
          >
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <span className="heading-editorial text-3xl md:text-4xl text-foreground block mb-2">15+</span>
                <span className="text-label text-muted-foreground">Years</span>
              </div>
              <div>
                <span className="heading-editorial text-3xl md:text-4xl text-foreground block mb-2">200+</span>
                <span className="text-label text-muted-foreground">Projects</span>
              </div>
              <div>
                <span className="heading-editorial text-3xl md:text-4xl text-foreground block mb-2">GTA</span>
                <span className="text-label text-muted-foreground">Based</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
