import ImageFallback from "@/helpers/ImageFallback";
import { markdownify } from "@/lib/utils/textConverter";
import { SolutionType } from "@/types";

import FeatureIcon from "./FeatureIcon";

const SolutionCard = ({ data }: { data: SolutionType }) => {
  return (
    <div className="w-full xl:h-full p-5 sm:p-10 min-w-0 overflow-hidden  ">
      <div className="grid xl:grid-cols-2 items-center gap-y-12 sm:min-w-0">
        <div className={"xl:col-span-1"}>
          <div className="sm:w-120 2xl:w-134 w-full">
            <FeatureIcon icon={data.icon} title={data.title} />
            <h3
              className="mb-4 has-em mt-10 "
              dangerouslySetInnerHTML={markdownify(data.title)}
            />
            <p className="text-lg xl:w-4/5 ">{data.content}</p>
          </div>
        </div>
        <div className="min-w-0 ">
          <div className="md:w-120 2xl:w-130 w-full sm:w-100 ">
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
    </div>
  );
};

export default SolutionCard;
