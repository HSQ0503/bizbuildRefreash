import ImageFallback from "@/helpers/ImageFallback";
import { plainify } from "@/lib/utils/textConverter";
import { CaseStudyType } from "@/types";
import Button from "./Button";

const CaseStudyCard = ({ caseStudy }: { caseStudy: CaseStudyType }) => {
  return (
    <div className="p-6 bg-light border border-border rounded-2xl hover:border-primary transition-all duration-300">
      <div className="bg-lighter h-50 rounded-[14px] flex justify-center items-center mb-6">
        <ImageFallback
          src={caseStudy.frontmatter.company_info?.logo || ""}
          alt={caseStudy.frontmatter.title}
          width={200}
          height={40}
          className="w-50 h-auto object-contain"
        />
      </div>
      <div className="mt-4">
        <span className="py-1.25 px-3.75 rounded-full inline-block border border-primary text-primary text-sm">
          {caseStudy.frontmatter.company_info?.industry}
        </span>
        <h3 className="text-h5 my-4 line-clamp-2">
          {caseStudy.frontmatter.title}
        </h3>
        <p className="line-clamp-2 text-text-dark/80 mb-6">
          {plainify(caseStudy.content || "")}
        </p>
        <Button
          href={`/case-studies/${caseStudy.slug}`}
          classNames="btn btn-outline-primary py-2 text-base"
          variant="outline-primary"
        >
          View Case Study
        </Button>
      </div>
    </div>
  );
};

export default CaseStudyCard;
