import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log("Form submitted:", formData);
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
    <section id="contact" className="py-24 md:py-32 lg:py-40 bg-secondary">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24" ref={ref}>
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="text-label text-muted-foreground block mb-8"
            >
              Contact
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-editorial text-3xl md:text-4xl lg:text-5xl text-foreground mb-10"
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
                <span className="text-label text-muted-foreground block mb-2">
                  Phone
                </span>
                <a
                  href="tel:647-892-2124"
                  className="body-refined text-lg text-foreground hover:text-muted-foreground transition-colors"
                >
                  647-892-2124
                </a>
              </div>

              <div>
                <span className="text-label text-muted-foreground block mb-2">
                  Email
                </span>
                <a
                  href="mailto:sales@arbourandoak.com"
                  className="body-refined text-lg text-foreground hover:text-muted-foreground transition-colors"
                >
                  sales@arbourandoak.com
                </a>
              </div>

              <div className="pt-4">
                <span className="body-refined text-muted-foreground">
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
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label
                  htmlFor="name"
                  className="text-label text-muted-foreground block mb-3"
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
                  className="w-full bg-transparent border-b border-border py-3 body-refined text-foreground focus:outline-none focus:border-foreground transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="text-label text-muted-foreground block mb-3"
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
                  className="w-full bg-transparent border-b border-border py-3 body-refined text-foreground focus:outline-none focus:border-foreground transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-label text-muted-foreground block mb-3"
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
                  className="w-full bg-transparent border-b border-border py-3 body-refined text-foreground focus:outline-none focus:border-foreground transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="text-label text-foreground hover:text-muted-foreground transition-colors duration-300 inline-flex items-center gap-3 group pt-4"
              >
                Send Message
                <span className="w-8 h-px bg-foreground group-hover:w-12 transition-all duration-300" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
