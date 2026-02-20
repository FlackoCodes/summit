import hero3d from "@/assets/hero-3d.png";

const stats = [
  { value: "100+", label: "Founders & Professionals" },
  { value: "50+", label: "Investors" },
  { value: "20+", label: "Speakers" },
  { value: "4+", label: "Global Cities" },
];

const HeroSection = () => {
  return (
    <section className="bg-hero text-hero-foreground pt-28 pb-16 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-hero-foreground/50 mb-6">
          <span className="text-primary">● CLEVA SUMMIT</span>
          <span>/</span>
          <span>2026 ●</span>
        </div>

        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display italic leading-tight mb-6">
              When Bold, Relentless Ideas Come Together, Greatness Happens.
            </h1>
            <p className="text-hero-foreground/60 text-sm md:text-base max-w-md leading-relaxed">
              A meeting point, annual convening Black founders, investors, and policymakers across Africa, Europe, and North America.
            </p>
          </div>

          <div className="w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 flex-shrink-0">
            <img src={hero3d} alt="3D Magnifying Glass" className="w-full h-full object-contain" />
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-8 md:gap-16 mt-12">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
              <div className="text-xs text-hero-foreground/50 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
