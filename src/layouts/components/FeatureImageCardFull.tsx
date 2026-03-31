import ImageFallback from "@/helpers/ImageFallback";
import { Feature } from "@/types";
import FeatureIcon from "./FeatureIcon";
import { markdownify } from "@/lib/utils/textConverter";

const FeatureImageCardFull = ({
  className,
  data,
}: {
  className?: string;
  data: Feature;
}) => {
  return (
    <div className={`p-8 sm:p-10 rounded-2xl ${className}`}>
      <div className="grid lg:grid-cols-2 items-center gap-y-12">
        <div className="lg:pr-10">
          <h3 className="mb-4 has-em text-h2" dangerouslySetInnerHTML={markdownify(data.title)} />
          <p className="text-lg xl:w-4/5">{data.content}</p>
          <ul className="mt-10 flex flex-col gap-y-4 xl:w-4/5">
            {data.bullet_list?.map((item, index) => (
              <li
                key={index}
                className="flex  gap-x-4 py-3.5 px-4.5 bg-zinc/20 rounded-xl items-center border-zinc/70 border"
              >
                <FeatureIcon
                  icon={item.icon || ""}
                  title={item.title || "Feature Icon"}
                />
                <span className="text-lg font-medium">{item.title}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <ImageFallback
            src={data.image || ""}
            alt={data.title || "Feature Image"}
            width={680}
            height={520}
            className="w-full h-auto object-cover rounded-2xl"
          />
        </div>
      </div>
    </div>
  );
};

export default FeatureImageCardFull;
