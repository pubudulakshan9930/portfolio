import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  });
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Esacape") {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  });
  useEffect(() => {});

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
  ];

  return (
    <>
      <header
        className={` w-full fixed top-0 left-0 right-0 py-2 z-100  ${isScrolled ? "backdrop-blur-3xl shadow-[0_4px_30px_rgba(34,197,94,0.25)]" : "bg-transparent"}`}
      >
        <nav className="flex mx-auto  items-center justify-between max-w-6xl px-4  py-1 ">
          <a
            href="#"
            className="  font-bold h1-logo"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Pubudu <span className="text-green-300 font-bold">Lakshan</span>
          </a>

          {/* Desktop Nav */}
          <div
            id="desktop-navigation"
            className="hidden md:flex py-1 px-3 rounded-full border border-white/20 bg-white/10 backdrop-blur-md shadow-lg transition-colors duration-300 hover:bg-white/15"
          >
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a href={link.href} key={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a href="#contact" className="bg-sky-400 rounded-full px-3 py-1  ">
              Contact Me
            </a>
          </div>

          {/* Mobile Menu Button */}

          <button
            className="md:hidden p-2 text-foreground cursor-pointer "
            type="button"
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
        {/* Mobile Menu */}

        <div
          id="mobile-navigation"
          inert={!isMobileMenuOpen}
          aria-hidden={!isMobileMenuOpen}
          className={`md:hidden overflow-hidden transition-[max-height,opacity,transform] duration-300 ease-in-out motion-reduce:transition-none ${
            isMobileMenuOpen
              ? "max-h-96 translate-y-0 opacity-100"
              : "max-h-0 -translate-y-2 opacity-0"
          }`}
        >
          <div className="mx-auto flex flex-col max-w-6xl justify-around gap-2 bg-transparent backdrop-blur-lg px-4 my-1 pb-3">
            {navLinks.map((link) => (
              <a
                href={link.href}
                key={link.href}
                className="font-bold py-2 w-full border-b border-white/20"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-cyan-500 block w-ful p-1 text-white rounded-md text-center mr-2 ml-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact Me
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
export default NavBar;
