import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

import kitchen1 from "@/assets/kitchen-1.png";
import kitchen2 from "@/assets/kitchen-2.png";
import kitchen3 from "@/assets/kitchen-3.png";
import bookshelf from "@/assets/bookshelf.png";
import closet1 from "@/assets/closet-1.jpg";
import closet2 from "@/assets/closet-2.jpg";

const images = [
  { src: kitchen2, alt: "Modern white kitchen with marble island", size: "large" },
  { src: closet1, alt: "Custom walnut closet with LED lighting", size: "small" },
  { src: bookshelf, alt: "Built-in bookshelf with window seat", size: "small" },
  { src: kitchen3, alt: "Bright transitional kitchen design", size: "small" },
  { src: closet2, alt: "Luxury walk-in closet with glass display", size: "small" },
  { src: kitchen1, alt: "Open concept kitchen and dining area", size: "wide" },
];

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="work" className="py-24 md:py-32 lg:py-40 bg-card">
      <div className="container mx-auto px-6 lg:px-12">
        <div ref={ref}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-taupe block mb-8"
          >
            Selected Work
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="heading-editorial text-3xl md:text-4xl lg:text-5xl text-foreground mb-16 md:mb-20"
          >
            A portfolio of craft
          </motion.h2>

          {/* Staggered gallery layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
            {/* Large hero image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="image-reveal md:col-span-8 aspect-[4/3]"
            >
              <img
                src={images[0].src}
                alt={images[0].alt}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Two stacked images */}
            <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="image-reveal aspect-[4/3]"
              >
                <img
                  src={images[1].src}
                  alt={images[1].alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="image-reveal aspect-[4/3]"
              >
                <img
                  src={images[2].src}
                  alt={images[2].alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            {/* Two smaller images */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="image-reveal md:col-span-4 aspect-[4/3]"
            >
              <img
                src={images[3].src}
                alt={images[3].alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="image-reveal md:col-span-4 aspect-[4/3]"
            >
              <img
                src={images[4].src}
                alt={images[4].alt}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Wide bottom image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="image-reveal md:col-span-4 aspect-[4/3]"
            >
              <img
                src={images[5].src}
                alt={images[5].alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;