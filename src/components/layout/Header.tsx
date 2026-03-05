import { useState } from "react";
import { Link } from "react-router-dom";
import { NavLink } from "@/components/NavLink";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-secondary/80 backdrop-blur-md shadow-lg py-3 md:py-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <nav className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <span className="text-label text-black transition-colors duration-300 text-sm sm:text-base">
              Toronto Reno Company
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            <NavLink
              to="/"
              className="text-label text-black hover:text-oak transition-colors duration-300"
              activeClassName="text-oak"
            >
              Home
            </NavLink>
            <NavLink
              to="/projects"
              className="text-label text-black hover:text-oak transition-colors duration-300"
              activeClassName="text-oak"
            >
              Projects
            </NavLink>
            <NavLink
              to="/about"
              className="text-label text-black hover:text-oak transition-colors duration-300"
              activeClassName="text-oak"
            >
              About
            </NavLink>
            <NavLink
              to="/services"
              className="text-label text-black hover:text-oak transition-colors duration-300"
              activeClassName="text-oak"
            >
              Services
            </NavLink>
            <NavLink
              to="/contact"
              className="text-label text-black hover:text-oak transition-colors duration-300"
              activeClassName="text-oak"
            >
              Contact
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-black p-2"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-black/20 pt-4">
            <div className="flex flex-col gap-4">
              <NavLink
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-label text-black hover:text-oak transition-colors duration-300 py-2"
                activeClassName="text-oak"
              >
                Home
              </NavLink>
              <NavLink
                to="/projects"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-label text-black hover:text-oak transition-colors duration-300 py-2"
                activeClassName="text-oak"
              >
                Projects
              </NavLink>
              <NavLink
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-label text-black hover:text-oak transition-colors duration-300 py-2"
                activeClassName="text-oak"
              >
                About
              </NavLink>
              <NavLink
                to="/services"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-label text-black hover:text-oak transition-colors duration-300 py-2"
                activeClassName="text-oak"
              >
                Services
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-label text-black hover:text-oak transition-colors duration-300 py-2"
                activeClassName="text-oak"
              >
                Contact
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
