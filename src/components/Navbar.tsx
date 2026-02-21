import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center">
          <span className="text-hero-foreground font-bold text-lg font-display italic tracking-tight">
            Cleva<span className="font-normal">Summit</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-hero-foreground/70 font-body">
          <a href="#" className="hover:text-hero-foreground transition-colors">
            Join Community
          </a>
          <a href="#" className="hover:text-hero-foreground transition-colors">
            2026 Editions
          </a>
          <a
            href="#"
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Investors →
          </a>
        </div>

        <button
          className="md:hidden text-hero-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-hero px-6 pb-4 flex flex-col gap-4 text-hero-foreground/70 text-sm font-body">
          <a href="#">Join Community</a>
          <a href="#">2026 Editions</a>
          <a
            href="#"
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium text-center"
          >
            Investors →
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
