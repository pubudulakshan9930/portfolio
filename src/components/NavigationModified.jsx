import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navRef = useRef(null);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Outside click and Escape key
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close menu when switching to desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleBreakpointChange = (event) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

  // Scroll-based navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className={`
        fixed top-0 left-0 z-50 w-full
        transition-[background-color,box-shadow] duration-300
        ${
          isScrolled
            ? "bg-slate-950/95 shadow-lg backdrop-blur-md"
            : "bg-slate-900 shadow-none"
        }
      `}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <a
          href="#home"
          className="font-bold text-white"
          onClick={closeMobileMenu}
        >
          Pubudu <span className="text-green-300">Lakshan</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              href={link.href}
              key={link.href}
              className="text-white hover:text-green-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="rounded-md bg-blue-600 px-4 py-2 text-white"
          >
            Contact Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="p-2 text-white md:hidden"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={
            isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation with Animation */}
      <div
        id="mobile-navigation"
        inert={!isMobileMenuOpen}
        aria-hidden={!isMobileMenuOpen}
        className={`
          md:hidden overflow-hidden
          transition-all duration-300 ease-in-out
          ${
            isMobileMenuOpen
              ? "max-h-96 opacity-100 translate-y-0"
              : "max-h-0 opacity-0 -translate-y-2"
          }
        `}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3">
          {navLinks.map((link) => (
            <a
              href={link.href}
              key={link.href}
              className="w-full border-b border-white/20 py-3 text-white"
              onClick={closeMobileMenu}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#signup"
            className="mt-2 rounded-md bg-blue-600 px-4 py-3 text-center text-white"
            onClick={closeMobileMenu}
          >
            Sign Up
          </a>
        </div>
      </div>
    </header>
  );
}

// export default NavBar;
