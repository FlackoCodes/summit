const builders = [
  {
    num: "01",
    title: "Founders & Operators",
    desc: "Access global markets and scaling tools",
  },
  {
    num: "02",
    title: "Investors & Allocators",
    desc: "Discover high-potential diverse founders",
  },
  {
    num: "03",
    title: "Policymakers",
    desc: "Collaborate to enable inclusive innovation",
  },
  {
    num: "04",
    title: "Ecosystem Builders",
    desc: "Accelerate momentum, bridge regional market capital",
  },
];

const BuildersSection = () => {
  return (
    <section className="bg-background py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-display mb-10">
          Built for the Builders.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {builders.map((b) => (
            <div
              key={b.num}
              className="relative border border-border rounded-xl p-6 flex flex-col gap-2 overflow-hidden hover:shadow-md transition-shadow group"
            >
              <h3 className="text-lg font-bold font-body">{b.title}</h3>
              <p className="text-sm text-muted-foreground">{b.desc}</p>
              <span className="absolute bottom-2 right-4 text-6xl font-bold text-border/50 font-body select-none group-hover:text-primary/20 transition-colors">
                {b.num}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuildersSection;
