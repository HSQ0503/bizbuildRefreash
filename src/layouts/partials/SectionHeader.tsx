import { markdownify } from "@/lib/utils/textConverter";
import { PageHeaderType } from "@/types";

const SectionHeader = ({ data }: { data: PageHeaderType }) => {
  return (
    <div className="flex flex-col justify-center items-center text-center gap-y-2 lg:w-2/3 mx-auto mb-14">
      {data.badge && (
        <span className="text-primary font-medium section-badge badge-glass-shine" data-aos="fade-up-sm">
          {data.badge}
        </span>
      )}
      <h2
        className="has-em text-h1"
        data-aos="fade-up-sm"
        data-aos-delay="100"
        dangerouslySetInnerHTML={markdownify(data.title)}
      />
      {data.subtitle && (
        <p
          className="text-lg font-medium"
          data-aos="fade-up-sm"
          data-aos-delay="200"
        >
          {data.subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
