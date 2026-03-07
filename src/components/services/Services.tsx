import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import project1 from "@/assets/project-1.png";
import project3 from "@/assets/project-3.png";
import project5 from "@/assets/project-5.png";
import { SafeImage } from "@/components/SafeImage";

const services = [
  {
    title: "Luxury Kitchens",
    description:
      "Thoughtfully designed spaces where form meets function. Custom cabinetry, premium materials, and meticulous attention to every detail.",
    image: project5,
  },
  {
    title: "Bathrooms",
    description:
      "Sophisticated bathroom renovations with high-end fixtures, custom millwork, and thoughtful design. Create your personal spa-like retreat.",
    image: project1,
  },
  {
    title: "Custom Residential",
    description:
      "Complete project management for discerning homeowners. Closets, vanities, entertainment units — all made to measure.",
    image: project3,
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div ref={ref}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-taupe block mb-4 sm:mb-8"
          >
            Services
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="heading-editorial text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground mb-8 sm:mb-12 md:mb-16 lg:mb-20"
          >
            What we do
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-8 lg:gap-12 mb-8 sm:mb-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                className="group"
              >
                <div className="image-reveal aspect-[4/3] mb-4 sm:mb-6">
                  <SafeImage
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-label text-oak block mb-3 sm:mb-4">
                  0{index + 1}
                </span>
                <h3 className="heading-editorial text-xl sm:text-2xl md:text-3xl text-foreground mb-3 sm:mb-4 group-hover:text-oak transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="body-refined text-sm sm:text-base text-muted-foreground">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* View All Services Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex justify-center pt-8 sm:pt-12"
          >
            <Link
              to="/services"
              className="text-label text-foreground hover:text-oak transition-colors duration-300 inline-flex items-center gap-2 sm:gap-3 group text-sm sm:text-base"
            >
              <span className="w-6 sm:w-8 h-px bg-oak group-hover:w-10 sm:group-hover:w-12 transition-all duration-300" />
              View All Services
              <span className="w-6 sm:w-8 h-px bg-oak group-hover:w-10 sm:group-hover:w-12 transition-all duration-300" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
