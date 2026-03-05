const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 sm:py-12 md:py-16 bg-background border-t border-oak/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 text-center md:text-left">
          <span className="text-label text-foreground text-xs sm:text-sm opacity-70">
            Toronto Reno Company
          </span>
          
          <p className="body-refined text-xs sm:text-sm text-muted-foreground">
            © {currentYear} Toronto Reno Company. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
