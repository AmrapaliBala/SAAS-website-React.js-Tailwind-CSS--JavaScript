import { Button } from "@/components/Button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about-ai" },
  { label: "Pricing", href: "#pricing" },
];

export const SaaSNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "glass-strong py-3" : "bg-transparent py-5"
      }`}
    >
      <nav className="container mx-auto px-6 md:px-10 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold">
            ✦
          </div>
          <span className="font-semibold text-lg">AIFix</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-md font-semibold text-white">
          {navLinks.map((link, idx) => (
            <a key={idx} href={link.href} className="hover:text-purple-400">
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Button className="bg-purple-500" size="sm">
            Get Started
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong animate-fade-in">
          <div className="container mx-auto px-6 py-12 flex flex-col items-center gap-5">

            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="text-lg text-white hover:text-purple-400"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <Button
              className="bg-purple-500 w-full"
              size="sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get Started
            </Button>

          </div>
        </div>
      )}
    </header>
  );
};