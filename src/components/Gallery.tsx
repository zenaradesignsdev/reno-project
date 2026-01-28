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
  { src: kitchen2, alt: "Modern white kitchen with marble island", span: "col-span-2 row-span-2" },
  { src: closet1, alt: "Custom walnut closet with LED lighting", span: "col-span-1 row-span-1" },
  { src: bookshelf, alt: "Built-in bookshelf with window seat", span: "col-span-1 row-span-1" },
  { src: kitchen3, alt: "Bright transitional kitchen design", span: "col-span-1 row-span-1" },
  { src: closet2, alt: "Luxury walk-in closet with glass display", span: "col-span-1 row-span-1" },
  { src: kitchen1, alt: "Open concept kitchen and dining area", span: "col-span-2 row-span-1" },
];

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="work" className="py-24 md:py-32 lg:py-40 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div ref={ref}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-muted-foreground block mb-8"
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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                className={`image-reveal ${image.span} aspect-[4/3] md:aspect-auto`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
