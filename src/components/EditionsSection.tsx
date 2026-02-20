const editions = [
  {
    country: "Canada",
    flag: "🇨🇦",
    date: "August 14th–16th, 2026",
    city: "Toronto",
    cta: "View summit details",
    featured: true,
  },
  {
    country: "Germany",
    flag: "🇩🇪",
    date: "September 5th–7th, 2026",
    city: "Toronto",
    cta: "Coming soon",
    featured: false,
  },
  {
    country: "United Kingdom",
    flag: "🇬🇧",
    date: "September 18–20th, 2026",
    city: "London",
    cta: "Pre-register now",
    featured: false,
  },
  {
    country: "Ghana",
    flag: "🇬🇭",
    date: "A great plan with, and...",
    city: "Accra",
    cta: "Save date for Accra",
    featured: false,
  },
];

const EditionsSection = () => {
  return (
    <section className="bg-background py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold font-body tracking-tight mb-3">
          CHOOSE YOUR EDITION
        </h2>
        <p className="text-muted-foreground text-sm mb-10 max-w-lg">
          The Cleva Summit rotates across emerging diaspora hubs. Select a city to experience the full event experience.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {editions.map((edition) => (
            <div
              key={edition.country}
              className={`rounded-xl p-6 flex flex-col gap-3 border transition-shadow hover:shadow-lg ${
                edition.featured
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-card-foreground border-border"
              }`}
            >
              <div className="text-5xl">{edition.flag}</div>
              <h3 className="text-xl font-bold font-body">{edition.country}</h3>
              <p className={`text-xs ${edition.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {edition.date} • {edition.city}
              </p>
              <button
                className={`mt-auto text-xs font-medium px-4 py-2 rounded-full border transition-colors ${
                  edition.featured
                    ? "border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
                    : "border-border text-foreground hover:bg-secondary"
                }`}
              >
                {edition.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EditionsSection;
