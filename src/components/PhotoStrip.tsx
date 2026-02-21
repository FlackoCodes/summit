import eventPhoto1 from "@/assets/summitHero1.jpg";
import eventPhoto2 from "@/assets/summitHero2.jpg";
import eventPhoto3 from "@/assets/summitHero3.jpg";

const PhotoStrip = () => {
  return (
    <section className="bg-secondary py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="aspect-[4/3] rounded-lg overflow-hidden">
            <img
              src={eventPhoto1}
              alt="Networking event"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] rounded-lg overflow-hidden">
            <img
              src={eventPhoto2}
              alt="Speaker at conference"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] rounded-lg overflow-hidden">
            <img
              src={eventPhoto3}
              alt="Conference attendees"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhotoStrip;
