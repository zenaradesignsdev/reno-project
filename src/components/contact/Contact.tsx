import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

interface ContactProps {
  showServiceAreas?: boolean;
}

const Contact = ({ showServiceAreas = false }: ContactProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission - show success but don't actually send
    setIsSubmitted(true);
    // Clear form after showing success
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-16 sm:py-24 md:py-32 lg:py-40 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24" ref={ref}>
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="text-label text-taupe block mb-4 sm:mb-8"
            >
              Contact
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-editorial text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 sm:mb-10"
            >
              Begin your project
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div>
                <span className="text-label text-taupe block mb-2">
                  Phone
                </span>
                <a
                  href="tel:416-555-0123"
                  className="body-refined text-base sm:text-lg text-foreground hover:text-muted-foreground transition-colors"
                >
                  416-555-0123
                </a>
              </div>

              <div>
                <span className="text-label text-taupe block mb-2">
                  Email
                </span>
                <a
                  href="mailto:info@torontorenocompany.com"
                  className="body-refined text-base sm:text-lg text-foreground hover:text-muted-foreground transition-colors break-words"
                >
                  info@torontorenocompany.com
                </a>
              </div>

              <div>
                <span className="text-label text-taupe block mb-2">
                  Business Hours
                </span>
                <div className="body-refined text-base sm:text-lg text-foreground space-y-1">
                  <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p>Saturday: 9:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>

              <div className="pt-4">
                <span className="body-refined text-sm sm:text-base text-muted-foreground">
                  Serving the Greater Toronto Area
                </span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              <div>
                <label
                  htmlFor="name"
                  className="text-label text-taupe block mb-3"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-oak/30 py-3 body-refined text-foreground focus:outline-none focus:border-oak transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="text-label text-taupe block mb-3"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-oak/30 py-3 body-refined text-foreground focus:outline-none focus:border-oak transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-label text-taupe block mb-3"
                >
                  Tell us about your project
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full bg-transparent border-b border-oak/30 py-3 body-refined text-foreground focus:outline-none focus:border-oak transition-colors resize-none"
                />
              </div>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-4"
                >
                  <p className="body-refined text-foreground">
                    Thank you! Your message has been sent successfully. We'll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <button
                  type="submit"
                  className="text-label text-foreground hover:text-oak transition-colors duration-300 inline-flex items-center gap-2 sm:gap-3 group pt-4 text-sm sm:text-base"
                >
                  Send Message
                  <span className="w-6 sm:w-8 h-px bg-oak group-hover:w-10 sm:group-hover:w-12 transition-all duration-300" />
                </button>
              )}
            </form>
          </motion.div>
        </div>

        {showServiceAreas && (
          <>
            {/* Service Areas Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12 sm:mt-16 md:mt-20"
            >
              <div className="border-t border-oak/30 pt-12 sm:pt-16">
                <div className="max-w-3xl mx-auto text-center mb-6 sm:mb-8">
                  <h2 className="heading-editorial text-2xl sm:text-3xl md:text-4xl text-foreground mb-3 sm:mb-4">
                    Proudly Serving the GTA
                  </h2>
                  <p className="body-refined text-base sm:text-lg text-muted-foreground">
                    Toronto • Mississauga • Brampton • Markham • Vaughan • Richmond Hill • Oakville • Burlington • Hamilton • Etobicoke • Scarborough • North York
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Google Maps Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-8 sm:mt-12"
            >
              <div className="w-full h-48 sm:h-64 md:h-80 bg-muted/50 border border-oak/20 rounded-sm overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.2692505426354!2d-79.38318668450267!3d43.65322697911784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4cb90d7c63b85%3A0x9c8b0e5b5b5b5b5b!2sToronto%2C%20ON!5e0!3m2!1sen!2sca!4v1234567890123!5m2!1sen!2sca"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
};

export default Contact;
