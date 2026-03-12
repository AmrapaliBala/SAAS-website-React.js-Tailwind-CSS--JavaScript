const footerLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about-ai" },
  { label: "Pricing", href: "#pricing" },
];

export const SaaSFooter = () => {
  return (
    <footer className="py-16 border-t border-border bg-background/60">

      <div className="container mx-auto px-6 md:px-10">

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Logo */}
          <div className="flex items-center gap-2">

            <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold">
              ✦
            </div>

            <span className="font-semibold text-lg">
              AIFix
            </span>

          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-8 text-sm text-faded-blue">

            {footerLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}

          </nav>

        </div>

      </div>

    </footer>
  );
};