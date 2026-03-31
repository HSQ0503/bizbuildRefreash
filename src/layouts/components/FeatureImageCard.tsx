import ImageFallback from "@/helpers/ImageFallback";
import { Feature } from "@/types";

const FeatureImageCard = ({
  data,
  className,
}: {
  data: Feature;
  className?: string;
}) => {
  return (
    <div
      className={`p-8 sm:p-10 rounded-2xl ${className} flex flex-col gap-y-8 justify-between`}
    >
      <div>
        <h3 className="text-h4 mb-4">{data.title}</h3>
        <p className="text-lg text-text-dark lg:w-4/5">{data.content}</p>
      </div>

      <ImageFallback
        src={data.image || ""}
        alt={data.title || "Feature Image"}
        width={500}
        height={350}
        className="w-full h-auto object-cover rounded-2xl"
      />
    </div>
  );
};

export default FeatureImageCard;
