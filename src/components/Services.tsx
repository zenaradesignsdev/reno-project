import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    title: "Luxury Kitchens",
    description:
      "Thoughtfully designed spaces where form meets function. Custom cabinetry, premium materials, and meticulous attention to every detail.",
  },
  {
    title: "Bespoke Woodwork",
    description:
      "From built-in libraries to statement millwork, we craft pieces that become the architectural soul of your home.",
  },
  {
    title: "Custom Residential",
    description:
      "Complete project management for discerning homeowners. Closets, vanities, entertainment units — all made to measure.",
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 md:py-32 lg:py-40 bg-secondary">
      <div className="container mx-auto px-6 lg:px-12">
        <div ref={ref}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-muted-foreground block mb-8"
          >
            Services
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="heading-editorial text-3xl md:text-4xl lg:text-5xl text-foreground mb-16 md:mb-20"
          >
            What we do
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-12 md:gap-8 lg:gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                className="group"
              >
                <span className="text-label text-stone block mb-4">
                  0{index + 1}
                </span>
                <h3 className="heading-editorial text-2xl md:text-3xl text-foreground mb-4">
                  {service.title}
                </h3>
                <p className="body-refined text-muted-foreground">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
