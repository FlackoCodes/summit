const QuoteSection = () => {
  return (
    <section className="bg-hero text-hero-foreground py-24 px-6 relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <p className="font-display italic text-2xl md:text-3xl lg:text-4xl leading-snug mb-10">
          "The diaspora is one of the most powerful, yet under-coordinated, forces in global entrepreneurship."
        </p>

        <h3 className="text-xl md:text-2xl font-display mb-4">
          We are building the foundation for legacy institutions.
        </h3>

        <p className="text-hero-foreground/50 text-sm max-w-md mx-auto">
          Strengthening Black communities and building global trust for the next generation to come.
        </p>
      </div>
    </section>
  );
};

export default QuoteSection;
