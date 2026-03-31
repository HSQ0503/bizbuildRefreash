import { TeamMember } from "@/app/about/page";
import ImageFallback from "@/helpers/ImageFallback";

const Member = ({ data }: { data: TeamMember }) => {
  return (
    <div className="bg-light border border-border relative rounded-2xl hover:border-primary transition-all duration-300 ">
      <ImageFallback
        src={data.image || ""}
        alt={data.name || "Team Member"}
        width={400}
        height={400}
        className="w-full h-auto object-cover rounded-2xl"
      />
      <div className="absolute bottom-3 right-1/2 translate-x-1/2 bg-lighter/80 p-4 rounded-lg w-[90%]">
        <h4 className="text-xl mb-1">{data.name}</h4>
        <p className="text-text-dark/90">{data.designation}</p>
      </div>
    </div>
  );
};

export default Member;
