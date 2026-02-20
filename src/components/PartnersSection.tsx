const partners = [
  "STARTUPS",
  "TECHSTARS",
  "Y COMBINATOR",
  "500 GLOBAL",
  "ANDREESSEN HOROWITZ",
  "SEQUOIA CAPITAL",
];

const PartnersSection = () => {
  return (
    <section className="bg-background py-12 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-8 md:gap-16">
        {partners.map((partner) => (
          <span
            key={partner}
            className="text-xs md:text-sm font-medium tracking-widest text-muted-foreground/60 uppercase"
          >
            {partner}
          </span>
        ))}
      </div>
    </section>
  );
};

export default PartnersSection;
