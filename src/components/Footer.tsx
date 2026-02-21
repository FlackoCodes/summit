import { Twitter, Youtube, Globe } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#E5E7EB] text-[#374151] py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <span className="font-display italic text-lg font-bold">
              Cleva<span className="text-primary">Summit</span>
            </span>
            <p className="text-[#374151] text-xs mt-2 max-w-sm">
              Connecting fragmented ecosystems to unlock global wealth.
            </p>
            <p className="text-[#374151] text-xs mt-4">
              © Copyright © {currentYear} All rights reserved.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <p className="text-sm font-medium">Stay in the loop</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-hero-foreground/10 border border-hero-foreground/20 text-hero-foreground placeholder:text-hero-foreground/40 rounded-md px-4 py-2 text-sm w-56 focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button className="bg-primary text-primary-foreground px-5 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
                subscribe
              </button>
            </div>
            <div className="flex gap-3 mt-2">
              <a
                href="#"
                className="text-[#374151] hover:text-primary transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="text-[#374151] hover:text-primary transition-colors"
              >
                <Youtube size={18} />
              </a>
              <a
                href="#"
                className="text-[#374151] hover:text-primary transition-colors"
              >
                <Globe size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
