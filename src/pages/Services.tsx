import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import project1 from "@/assets/project-1.png";
import project2 from "@/assets/project-2.png";
import project3 from "@/assets/project-3.png";
import project4 from "@/assets/project-4.png";
import project5 from "@/assets/project-5.png";
import serviceDriveway from "@/assets/service-driveway.png";
import servicePool from "@/assets/service-pool.png";
import serviceRoof from "@/assets/service-roof.png";
import { SafeImage } from "@/components/SafeImage";

const services = [
  {
    title: "Luxury Kitchens",
    description: "Complete kitchen transformations featuring custom cabinetry, premium appliances, and elegant finishes. We design spaces that are both beautiful and highly functional.",
    category: "Interior",
    image: project2,
    whatsIncluded: ["Custom cabinetry design & installation", "Premium appliance selection", "Countertop installation", "Backsplash & tile work", "Lighting design", "Plumbing & electrical"],
    typicalScope: "Full kitchen renovation including cabinets, countertops, appliances, flooring, and lighting. May include island installation, pantry organization, and custom storage solutions.",
    typicalTimeline: "8-12 weeks",
  },
  {
    title: "Bathrooms",
    description: "Sophisticated bathroom renovations with high-end fixtures, custom millwork, and thoughtful design. Create your personal spa-like retreat.",
    category: "Interior",
    image: project1,
    whatsIncluded: ["Fixture selection & installation", "Custom vanity & millwork", "Tile & flooring", "Shower & tub installation", "Lighting & ventilation", "Plumbing & electrical"],
    typicalScope: "Complete bathroom renovation including fixtures, vanity, tile work, shower/tub, lighting, and all plumbing/electrical updates.",
    typicalTimeline: "6-10 weeks",
  },
  {
    title: "Custom Residential",
    description: "Complete project management for discerning homeowners. Closets, vanities, entertainment units, and more—all made to measure.",
    category: "Interior",
    image: project3,
    whatsIncluded: ["Custom millwork design", "Built-in storage solutions", "Entertainment units", "Closet systems", "Custom furniture pieces", "Project management"],
    typicalScope: "Custom built-ins, closets, entertainment centers, or combination of multiple spaces. Tailored to specific needs and space requirements.",
    typicalTimeline: "4-8 weeks",
  },
  {
    title: "Outdoor Driveways",
    description: "Durable and beautiful driveway solutions using premium materials. From interlocking pavers to stamped concrete, we create entrances that make a statement.",
    category: "Exterior",
    image: serviceDriveway,
    whatsIncluded: ["Material selection & consultation", "Site preparation & grading", "Base installation", "Paving or concrete work", "Drainage solutions", "Sealing & finishing"],
    typicalScope: "Complete driveway installation or renovation including base preparation, material installation, and proper drainage. May include walkway integration.",
    typicalTimeline: "2-4 weeks",
  },
  {
    title: "Decks & Woodwork",
    description: "Stunning outdoor deck transformations and custom woodwork that extend your living space. Premium materials and thoughtful design that complements your home.",
    category: "Exterior",
    image: project4,
    whatsIncluded: ["Design & planning", "Material selection", "Deck construction", "Railings & stairs", "Custom woodwork features", "Staining & finishing"],
    typicalScope: "New deck construction or complete renovation including structure, decking, railings, stairs, and any custom features like built-in seating or pergolas.",
    typicalTimeline: "4-8 weeks",
  },
  {
    title: "Pools",
    description: "Luxury pool installations and renovations. From design to completion, we create stunning aquatic spaces that become the centerpiece of your backyard.",
    category: "Exterior",
    image: servicePool,
    whatsIncluded: ["Pool design & planning", "Excavation & construction", "Pool equipment installation", "Decking & coping", "Landscaping integration", "Fencing & safety"],
    typicalScope: "Complete pool installation including excavation, pool structure, equipment, decking, and surrounding landscape integration. May include hot tub or water features.",
    typicalTimeline: "12-20 weeks",
  },
  {
    title: "Patios",
    description: "Beautiful patio spaces designed for entertaining and relaxation. We create outdoor living areas that seamlessly blend with your home's architecture.",
    category: "Exterior",
    image: project4,
    whatsIncluded: ["Design consultation", "Material selection", "Site preparation", "Patio installation", "Drainage & grading", "Finishing touches"],
    typicalScope: "Patio installation or renovation including base preparation, material installation (stone, pavers, or concrete), and integration with existing landscape.",
    typicalTimeline: "2-5 weeks",
  },
  {
    title: "Roofs",
    description: "Expert roofing services using quality materials and proven techniques. We ensure your home is protected while maintaining its aesthetic appeal.",
    category: "Exterior",
    image: serviceRoof,
    whatsIncluded: ["Roof inspection & assessment", "Material selection", "Old roof removal", "New roof installation", "Gutter & flashing work", "Cleanup & warranty"],
    typicalScope: "Complete roof replacement or major repair including removal of old materials, installation of new roofing system, and all associated flashing and gutter work.",
    typicalTimeline: "1-3 weeks",
  },
];

const ServicesPage = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <Layout>
      <div className="pt-24 sm:pt-32 pb-16 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center border-b border-oak/30 pb-12 sm:pb-16 mb-12 sm:mb-16"
          >
            <span className="text-label text-taupe block mb-4">What We Offer</span>
            <h1 className="heading-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 sm:mb-6">
              Comprehensive Solutions
            </h1>
            <p className="body-refined text-base sm:text-lg text-muted-foreground">
              From concept to completion, we deliver exceptional craftsmanship tailored to your vision. Interior and exterior renovations, all under one roof.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div ref={containerRef} className="space-y-16 sm:space-y-20 md:space-y-24">
            {/* Interior Services */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="mb-8 sm:mb-12"
              >
                <span className="text-label text-oak block mb-2">Interior</span>
                <h2 className="heading-editorial text-2xl sm:text-3xl md:text-4xl text-foreground">
                  Inside Your Home
                </h2>
              </motion.div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {services
                  .filter((service) => service.category === "Interior")
                  .map((service, index) => (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, y: 30 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      className="group bg-background/50 hover:bg-background/80 border border-oak/10 hover:border-oak/30 transition-all duration-300 overflow-hidden"
                    >
                      <div className="image-reveal aspect-[4/3]">
                        <SafeImage
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6 sm:p-8">
                        <span className="text-label text-oak block mb-3 sm:mb-4">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="heading-editorial text-xl sm:text-2xl md:text-3xl text-foreground mb-3 sm:mb-4 group-hover:text-oak transition-colors duration-300">
                          {service.title}
                        </h3>
                        <p className="body-refined text-sm sm:text-base text-muted-foreground leading-relaxed mb-6 sm:mb-8">
                          {service.description}
                        </p>

                        {/* Project Details */}
                        <div className="space-y-5 sm:space-y-6 pt-6 sm:pt-8 border-t border-oak/20">
                          {/* What's Included */}
                          <div>
                            <span className="text-label text-taupe block mb-2 text-xs sm:text-sm">What's Included</span>
                            <ul className="space-y-1.5">
                              {service.whatsIncluded.map((item, idx) => (
                                <li key={idx} className="body-refined text-xs sm:text-sm text-foreground flex items-start">
                                  <span className="text-oak mr-2 mt-1">•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Typical Project Scope */}
                          <div>
                            <span className="text-label text-taupe block mb-2 text-xs sm:text-sm">Typical Project Scope</span>
                            <p className="body-refined text-xs sm:text-sm text-foreground leading-relaxed">
                              {service.typicalScope}
                            </p>
                          </div>

                          {/* Typical Timeline */}
                          <div>
                            <span className="text-label text-taupe block mb-2 text-xs sm:text-sm">Typical Timeline</span>
                            <p className="body-refined text-xs sm:text-sm text-oak font-medium">
                              {service.typicalTimeline}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>

            {/* Exterior Services */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mb-8 sm:mb-12"
              >
                <span className="text-label text-oak block mb-2">Exterior</span>
                <h2 className="heading-editorial text-2xl sm:text-3xl md:text-4xl text-foreground">
                  Outside Your Home
                </h2>
              </motion.div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {services
                  .filter((service) => service.category === "Exterior")
                  .map((service, index) => (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, y: 30 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                      className="group bg-background/50 hover:bg-background/80 border border-oak/10 hover:border-oak/30 transition-all duration-300 overflow-hidden"
                    >
                      <div className="image-reveal aspect-[4/3]">
                        <SafeImage
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6 sm:p-8">
                        <span className="text-label text-oak block mb-3 sm:mb-4">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="heading-editorial text-xl sm:text-2xl md:text-3xl text-foreground mb-3 sm:mb-4 group-hover:text-oak transition-colors duration-300">
                          {service.title}
                        </h3>
                        <p className="body-refined text-sm sm:text-base text-muted-foreground leading-relaxed mb-6 sm:mb-8">
                          {service.description}
                        </p>

                        {/* Project Details */}
                        <div className="space-y-5 sm:space-y-6 pt-6 sm:pt-8 border-t border-oak/20">
                          {/* What's Included */}
                          <div>
                            <span className="text-label text-taupe block mb-2 text-xs sm:text-sm">What's Included</span>
                            <ul className="space-y-1.5">
                              {service.whatsIncluded.map((item, idx) => (
                                <li key={idx} className="body-refined text-xs sm:text-sm text-foreground flex items-start">
                                  <span className="text-oak mr-2 mt-1">•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Typical Project Scope */}
                          <div>
                            <span className="text-label text-taupe block mb-2 text-xs sm:text-sm">Typical Project Scope</span>
                            <p className="body-refined text-xs sm:text-sm text-foreground leading-relaxed">
                              {service.typicalScope}
                            </p>
                          </div>

                          {/* Typical Timeline */}
                          <div>
                            <span className="text-label text-taupe block mb-2 text-xs sm:text-sm">Typical Timeline</span>
                            <p className="body-refined text-xs sm:text-sm text-oak font-medium">
                              {service.typicalTimeline}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 sm:mt-20 md:mt-24 pt-12 sm:pt-16 border-t border-oak/30 text-center"
          >
            <p className="body-refined text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto">
              Ready to transform your space? Let's discuss your project and bring your vision to life.
            </p>
            <motion.a
              href="/contact"
              className="text-label text-foreground hover:text-oak transition-colors duration-300 inline-flex items-center gap-2 sm:gap-3 group text-sm sm:text-base"
            >
              <span className="w-6 sm:w-8 h-px bg-oak group-hover:w-10 sm:group-hover:w-12 transition-all duration-300" />
              Get Started
              <span className="w-6 sm:w-8 h-px bg-oak group-hover:w-10 sm:group-hover:w-12 transition-all duration-300" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default ServicesPage;
