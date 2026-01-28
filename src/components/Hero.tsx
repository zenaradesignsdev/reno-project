import { motion } from "framer-motion";
import kitchen1 from "@/assets/kitchen-1.png";

const Hero = () => {
  const scrollToWork = () => {
    const element = document.getElementById("work");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-end pb-16 md:pb-24">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={kitchen1}
          alt="Luxury kitchen crafted by Arbour Oak"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h1 className="heading-display text-4xl md:text-6xl lg:text-7xl text-foreground mb-6">
            Luxury Kitchens &<br />
            Bespoke Woodwork
          </h1>
          <p className="body-refined text-lg md:text-xl text-muted-foreground max-w-xl mb-10">
            Crafted for refined spaces
          </p>
          <button
            onClick={scrollToWork}
            className="text-label text-foreground hover:text-muted-foreground transition-colors duration-300 inline-flex items-center gap-3 group"
          >
            View Work
            <span className="w-8 h-px bg-foreground group-hover:w-12 transition-all duration-300" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
