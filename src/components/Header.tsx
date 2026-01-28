import { useState, useEffect } from "react";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <nav className="flex items-center justify-between">
          <a href="#" className="flex items-center">
            <img
              src={logo}
              alt="Arbour Oak"
              className="h-10 md:h-12 w-auto"
            />
          </a>

          <div className="hidden md:flex items-center gap-10">
            <button
              onClick={() => scrollToSection("work")}
              className="text-label text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Work
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-label text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-label text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-label text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Contact
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
