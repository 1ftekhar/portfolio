import { Button } from "@/components/Button";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
          isScrolled ? "glass-strong py-3" : "bg-transparent py-5"
        }  z-50`}
      >
        <nav className="container mx-auto px-6 flex items-center justify-between">
          <a
            href="#"
            className="text-xl font-bold tracking-tight hover:text-primary"
          >
            SI<span className="text-primary">.</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
              {navLinks.map((link, index) => (
                <a
                  href={link.href}
                  key={index}
                  className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button size="sm" href="#contact">
              Contact Me
            </Button>
          </div>
        </nav>
      </header>

      {/* Mobile menu: rendered outside the header so the overlay can dim the whole page */}
      <div
        className={`menu-overlay md:hidden z-[60] ${
          isMobileMenuOpen ? "is-active" : ""
        }`}
        onClick={closeMenu}
      />

      <div className="md:hidden fixed inset-x-0 top-0 z-[70] pointer-events-none">
        <div className="container mx-auto px-6 flex justify-end">
          <div
            className={`relative w-28 h-11 pointer-events-auto transition-[margin] duration-500 ${
              isScrolled ? "mt-1" : "mt-3"
            }`}
          >
            <div className={`morph-menu ${isMobileMenuOpen ? "is-open" : ""}`}>
              <button
                type="button"
                className="menu-trigger"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
              >
                <span className="menu-label">
                  <span className="label-open">Menu</span>
                  <span className="label-close">Close</span>
                </span>
                <span className="menu-burger" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </button>

              <div className="menu-links">
                {navLinks.map((link, index) => (
                  <a
                    href={link.href}
                    key={index}
                    onClick={closeMenu}
                    className="text-4xl font-medium text-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                ))}

                <Button href="#contact" onClick={closeMenu} className="mt-2">
                  Contact Me
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
