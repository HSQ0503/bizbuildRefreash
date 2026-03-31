import ImageFallback from "@/helpers/ImageFallback";


const FeatureIcon = ({ icon, title }: { icon: string; title: string }) => {
  return (
    <div className="p-2 rounded-lg  bg-dark inline-block icon-shadow shrink-0">
      <ImageFallback
        src={icon}
        alt={title}
        width={24}
        height={24}
        className="w-6 h-6"
      />
    </div>
  );
};

export default FeatureIcon;
