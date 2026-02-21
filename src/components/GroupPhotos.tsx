import groupPhoto1 from "@/assets/summit4.jpg";
import groupPhoto2 from "@/assets/summit5.jpg";

const GroupPhotos = () => {
  return (
    <section className="bg-background px-6 pb-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="aspect-[4/3] rounded-2xl overflow-hidden">
          <img
            src={groupPhoto1}
            alt="Group photo 1"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="aspect-[4/3] rounded-2xl overflow-hidden">
          <img
            src={groupPhoto2}
            alt="Group photo 2"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default GroupPhotos;
