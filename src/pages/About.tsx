import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import ceoImage from "@/assets/ceo-david-mitchell.png";
import { SafeImage } from "@/components/SafeImage";

const AboutPage = () => {
  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const ceoRef = useRef(null);
  const teamRef = useRef(null);
  const valuesRef = useRef(null);
  
  const isHeroInView = useInView(heroRef, { once: true, margin: "-50px" });
  const isStoryInView = useInView(storyRef, { once: true, margin: "-100px" });
  const isCeoInView = useInView(ceoRef, { once: true, margin: "-100px" });
  const isTeamInView = useInView(teamRef, { once: true, margin: "-100px" });
  const isValuesInView = useInView(valuesRef, { once: true, margin: "-100px" });

  return (
    <Layout>
      <div className="pt-24 sm:pt-32 pb-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          {/* Hero Section */}
          <motion.div
            ref={heroRef}
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center border-b border-oak/30 pb-12 sm:pb-16 mb-16 sm:mb-20"
          >
            <span className="text-label text-taupe block mb-4">About Us</span>
            <h1 className="heading-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 sm:mb-6">
              Crafting Excellence, One Project at a Time
            </h1>
            <p className="body-refined text-base sm:text-lg text-muted-foreground">
              Meet the people behind the craft. Learn about our journey, our values, and the team dedicated to bringing your vision to life.
            </p>
          </motion.div>

          {/* Our Story Section */}
          <motion.div
            ref={storyRef}
            initial={{ opacity: 0, y: 30 }}
            animate={isStoryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto mb-20 sm:mb-32"
          >
            <span className="text-label text-taupe block mb-4 sm:mb-6">Our Story</span>
            <h2 className="heading-editorial text-2xl sm:text-3xl md:text-4xl text-foreground mb-6 sm:mb-8">
              Built on a Foundation of Craftsmanship
            </h2>
            <div className="body-refined text-base sm:text-lg text-muted-foreground space-y-4 sm:space-y-6 leading-relaxed">
              <p>
                Toronto Reno Company was founded in 2009 with a simple belief: that every home deserves the kind of attention to detail and quality craftsmanship that transforms spaces into sanctuaries. What started as a small team of passionate woodworkers has grown into a trusted name across the Greater Toronto Area.
              </p>
              <p>
                Over the past 15 years, we've completed over 200 projects, each one a testament to our commitment to excellence. From luxury kitchen renovations to custom millwork, we've built our reputation one satisfied client at a time. But more than the numbers, it's the relationships we've forged and the homes we've transformed that define who we are.
              </p>
              <p>
                Today, we're proud to be a team of 12 skilled craftspeople, designers, and project managers, all united by a shared passion for creating spaces that are both beautiful and built to last. We're not just renovators—we're artisans who happen to work in homes.
              </p>
            </div>
          </motion.div>

          {/* CEO Section */}
          <motion.div
            ref={ceoRef}
            initial={{ opacity: 0, y: 30 }}
            animate={isCeoInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto mb-20 sm:mb-32"
          >
            <div className="grid md:grid-cols-3 gap-8 md:gap-12 items-start">
              <div className="md:col-span-1">
                <div className="aspect-square bg-oak/10 rounded-sm mb-6 overflow-hidden">
                  <SafeImage
                    src={ceoImage}
                    alt="David Mitchell, Founder & CEO"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <span className="text-label text-taupe block mb-3">Leadership</span>
                <h2 className="heading-editorial text-2xl sm:text-3xl md:text-4xl text-foreground mb-4 sm:mb-6">
                  David Mitchell
                </h2>
                <p className="body-refined text-sm sm:text-base text-oak mb-4 sm:mb-6">
                  Founder & CEO
                </p>
                <div className="body-refined text-base sm:text-lg text-muted-foreground space-y-4 leading-relaxed">
                  <p>
                    David started Toronto Reno Company after spending a decade working in high-end residential construction. A carpenter by trade, he grew frustrated with the industry's focus on speed over quality. "I wanted to build things the way they used to be built—with care, with time, and with pride," he says.
                  </p>
                  <p>
                    When he's not on a job site or meeting with clients, you'll find David in his workshop, working on personal projects or mentoring the next generation of craftspeople. He believes that great work comes from great people, which is why he's built a team that shares his values and commitment to excellence.
                  </p>
                  <p>
                    "Every project is someone's home. That's not something we take lightly. When a family trusts us with their space, we treat it like our own."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Team Section */}
          <motion.div
            ref={teamRef}
            initial={{ opacity: 0, y: 30 }}
            animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto mb-20 sm:mb-32"
          >
            <span className="text-label text-taupe block mb-4 sm:mb-6">Our Team</span>
            <h2 className="heading-editorial text-2xl sm:text-3xl md:text-4xl text-foreground mb-6 sm:mb-8">
              The People Behind the Craft
            </h2>
            <div className="body-refined text-base sm:text-lg text-muted-foreground space-y-4 sm:space-y-6 leading-relaxed">
              <p>
                Our team of 12 includes master carpenters, skilled millworkers, experienced project managers, and talented designers. What unites us isn't just our skill—it's our shared commitment to doing things right, even when it takes longer.
              </p>
              <p>
                We're a diverse group: some of us have been in the trade for 30 years, others are bringing fresh perspectives and modern techniques. But we all share the same philosophy: quality over speed, craftsmanship over shortcuts, and relationships over transactions.
              </p>
              <p>
                Many of our team members have been with us for over a decade. That continuity means you're not just getting skilled hands—you're getting people who understand our standards, our process, and our commitment to your satisfaction. We're not a revolving door of contractors; we're a team that grows together and learns from each project.
              </p>
            </div>
          </motion.div>

          {/* Values Section */}
          <motion.div
            ref={valuesRef}
            initial={{ opacity: 0, y: 30 }}
            animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto mb-16 sm:mb-20"
          >
            <span className="text-label text-taupe block mb-4 sm:mb-6">Our Values</span>
            <h2 className="heading-editorial text-2xl sm:text-3xl md:text-4xl text-foreground mb-8 sm:mb-12">
              What Guides Us
            </h2>
            <div className="grid sm:grid-cols-2 gap-8 sm:gap-12">
              <div>
                <h3 className="heading-editorial text-xl sm:text-2xl text-foreground mb-3 sm:mb-4">
                  Craftsmanship First
                </h3>
                <p className="body-refined text-sm sm:text-base text-muted-foreground">
                  We believe in doing things the right way, not the fast way. Every joint, every finish, every detail matters.
                </p>
              </div>
              <div>
                <h3 className="heading-editorial text-xl sm:text-2xl text-foreground mb-3 sm:mb-4">
                  Honest Communication
                </h3>
                <p className="body-refined text-sm sm:text-base text-muted-foreground">
                  No surprises, no hidden costs, no false promises. We're transparent about timelines, budgets, and challenges.
                </p>
              </div>
              <div>
                <h3 className="heading-editorial text-xl sm:text-2xl text-foreground mb-3 sm:mb-4">
                  Long-Term Thinking
                </h3>
                <p className="body-refined text-sm sm:text-base text-muted-foreground">
                  We build for the long haul. Our work is designed to last, to age gracefully, and to become part of your home's story.
                </p>
              </div>
              <div>
                <h3 className="heading-editorial text-xl sm:text-2xl text-foreground mb-3 sm:mb-4">
                  Respect for Your Space
                </h3>
                <p className="body-refined text-sm sm:text-base text-muted-foreground">
                  We treat your home with the same care we'd treat our own. Clean workspaces, respectful timelines, and minimal disruption.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isValuesInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-4xl mx-auto pt-12 sm:pt-16 border-t border-oak/30"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-center">
              <div>
                <span className="heading-editorial text-3xl sm:text-4xl md:text-5xl text-oak block mb-2 sm:mb-3">15+</span>
                <span className="text-label text-taupe text-xs sm:text-sm">Years Experience</span>
              </div>
              <div>
                <span className="heading-editorial text-3xl sm:text-4xl md:text-5xl text-oak block mb-2 sm:mb-3">200+</span>
                <span className="text-label text-taupe text-xs sm:text-sm">Projects Completed</span>
              </div>
              <div>
                <span className="heading-editorial text-3xl sm:text-4xl md:text-5xl text-oak block mb-2 sm:mb-3">12</span>
                <span className="text-label text-taupe text-xs sm:text-sm">Team Members</span>
              </div>
              <div>
                <span className="heading-editorial text-3xl sm:text-4xl md:text-5xl text-oak block mb-2 sm:mb-3">GTA</span>
                <span className="text-label text-taupe text-xs sm:text-sm">Serving Toronto</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
