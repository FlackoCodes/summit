import { Check } from "lucide-react";

const pillars = [
  "OnB facilitates access to key conversations in tech",
  "It cultivates space for formal and informal partnerships",
  "Empower Black-led ventures to scale beyond home markets",
];

const MissionSection = () => {
  return (
    <section className="bg-background py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
              THE MISSION
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display leading-tight mb-6">
              Closing the Gap Between Local Talent and International Capital.
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              We're building a purpose-only diaspora ecosystem where global entrepreneurs scale their
              businesses in the catalytic carbon.
            </p>
          </div>

          <div className="flex flex-col gap-4 pt-4">
            {pillars.map((pillar) => (
              <div
                key={pillar}
                className="flex items-center gap-3 border border-border rounded-full px-6 py-4 text-sm text-foreground/80"
              >
                <Check size={16} className="text-primary flex-shrink-0" />
                <span>{pillar}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
