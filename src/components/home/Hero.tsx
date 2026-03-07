import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroBackground from "@/assets/hero-background.png";
import { SafeImage } from "@/components/SafeImage";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-end pt-16 sm:pt-20 pb-12 sm:pb-16 md:pb-24">
      {/* Background Image */}
      <div className="absolute inset-0">
        <SafeImage
          src={heroBackground}
          alt=""
          className="w-full h-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h1 className="heading-display text-4xl sm:text-4xl md:text-6xl lg:text-7xl text-foreground mb-4 sm:mb-6 leading-tight">
            Luxury Kitchens &<br />
            Bespoke Woodwork
          </h1>
          <p className="body-refined text-lg sm:text-lg md:text-xl text-muted-foreground max-w-xl mb-6 sm:mb-10">
            Crafted for refined spaces
          </p>
          <Link
            to="/projects"
            className="text-label text-foreground hover:text-oak transition-colors duration-300 inline-flex items-center gap-2 sm:gap-3 group text-sm sm:text-base"
          >
            View Projects
            <span className="w-6 sm:w-8 h-px bg-oak group-hover:w-10 sm:group-hover:w-12 transition-all duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
