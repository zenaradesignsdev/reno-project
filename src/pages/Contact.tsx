import Layout from "@/components/layout/Layout";
import Contact from "@/components/contact/Contact";
import { motion } from "framer-motion";

const ContactPage = () => {
  return (
    <Layout>
      <div className="pt-32 pb-16 bg-secondary">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6 lg:px-12 mb-20"
        >
          <div className="max-w-3xl mx-auto text-center border-b border-oak/30 pb-16">
            <span className="text-label text-taupe block mb-4">Get In Touch</span>
            <h1 className="heading-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Let's Start Your Project
            </h1>
            <p className="body-refined text-lg text-muted-foreground">
              We're here to bring your vision to life. Reach out and let's discuss how we can transform your space.
            </p>
          </div>
        </motion.div>
        <Contact showServiceAreas={true} />
      </div>
    </Layout>
  );
};

export default ContactPage;
