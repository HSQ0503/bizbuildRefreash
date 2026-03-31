import { Feature } from "@/types";
import FeatureIcon from "./FeatureIcon";

const FeatureCard = ({
  feature,
  size,
  className,
}: {
  feature: Feature;
  size?: string;
  className?: string;
}) => {
  return (
    <div
      className={`group p-8 rounded-3xl border border-zinc/90 bg-lighter corner-squircle transform transition-transform duration-500 ease-in-out hover:-translate-y-3  cursor-pointer ${size === "sm" ? "px-5!" : ""} ${className || ""} h-full`}
    >
      <div className="inline-block transition-transform duration-300 ease-in-out transform-gpu group-hover:scale-110 group-hover:rotate-6">
        <FeatureIcon
          icon={feature.icon || ""}
          title={feature.title || "Feature Icon"}
        />
      </div>

      <h3
        className={`text-h4 font-semibold mb-4 mt-12 transition-transform duration-300 ${size === "sm" ? "text-2xl!" : ""} `}
      >
        {feature.title}
      </h3>
      <p className={`text-lg text-text-dark transition-colors duration-300 ${size === "sm" ? "text-base!" : ""} group-hover:opacity-95`}>{feature.content}</p>
    </div>
  );
};

export default FeatureCard;
