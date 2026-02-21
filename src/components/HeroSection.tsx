import hero3d from "@/assets/summitHero.png";

const stats = [
  { value: "100+", label: "Founders & Professionals" },
  { value: "50+", label: "Investors" },
  { value: "20+", label: "Speakers" },
  { value: "4+", label: "Global Cities" },
];

const HeroSection = () => {
  return (
    <section className="bg-hero text-hero-foreground pt-32 pb-20 px-6 relative overflow-hidden min-h-[90vh]">
      <div className="max-w-7xl mx-auto relative">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs tracking-widest mb-8">
          <span className="text-primary">•</span>
          <span className="text-primary font-semibold">GLOBAL SUMMIT</span>
          <span className="text-primary">·</span>
          <span className="text-primary font-semibold">2026</span>
          <span className="text-primary">•</span>
        </div>

        <div className="relative">
          {/* 3D Image - positioned absolutely on the right */}
          <div className="hidden lg:block absolute -right-16 -top-16 w-[500px] h-[600px]">
            <img
              src={hero3d}
              alt="3D Magnifying Glass"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="max-w-3xl relative z-10">
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-normal leading-[1.05] mb-8 tracking-tight">
              When Bold, Relentless Ideas Come Together, Greatness Happens.
            </h1>
            <p className="text-hero-foreground/50 text-base md:text-lg max-w-xl leading-relaxed">
              A rotating global summit uniting Black founders, investors, and
              policymakers across Africa, Europe, and North America.
            </p>
          </div>
        </div>

        {/* Divider line */}
        <div className="mt-14 mb-10 h-px bg-gradient-to-r from-primary/60 via-primary/30 to-transparent max-w-4xl" />

        {/* Stats */}
        <div className="flex flex-wrap gap-12 md:gap-20">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-hero-foreground/40 mt-2 tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
