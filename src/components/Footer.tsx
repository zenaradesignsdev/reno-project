import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 md:py-16 bg-background border-t border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <img
            src={logo}
            alt="Arbour Oak"
            className="h-8 w-auto opacity-70"
          />
          
          <p className="body-refined text-sm text-muted-foreground">
            © {currentYear} Arbour Oak. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
