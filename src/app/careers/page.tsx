import FadeUp from "@/components/FadeUp";
import FeatureCard from "@/components/FeatureCard";
import JobListing from "@/components/JobListing";
import MainContainer from "@/components/MainContainer";
import ImageFallback from "@/helpers/ImageFallback";
import { getListPage, getSinglePage } from "@/lib/contentParser";
import CallToAction from "@/partials/CallToAction";
import FAQ from "@/partials/FAQ";
import PageHeader from "@/partials/PageHeader";
import SectionHeader from "@/partials/SectionHeader";
import SeoMeta from "@/partials/SeoMeta";
import { CommonSection, PageHeaderType, RegularPage } from "@/types";
interface CareersPageData extends RegularPage {
  frontmatter: RegularPage["frontmatter"] & {
    why_working_with_us: CommonSection;
    where_we_work: {
      enable: boolean;
      title: string;
      subtitle: string;
      office_gallery: string[];
    };
    benefits: CommonSection;
    job_listing: PageHeaderType;
  };
}

const CareersPage = () => {
  const careerIndex: CareersPageData = getListPage(`careers/_index.md`);
  const {
    title,
    meta_title,
    description,
    image,
    page_header,
    why_working_with_us,
    where_we_work,
    benefits,
    job_listing,
  } = careerIndex.frontmatter;

  const careers = getSinglePage("careers");

  const faqs = getListPage("sections/faq.md");
  const callToAction = getListPage("sections/call-to-action.md");
  return (
    <>
      <SeoMeta
        title={title}
        meta_title={meta_title}
        description={description}
        image={image}
      />
      <PageHeader page_header={page_header!} />

      {why_working_with_us.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <SectionHeader data={why_working_with_us} />
              <div className="grid lg:grid-cols-3 gap-6">
                {why_working_with_us.features.map((feature, index) => (
                  <FadeUp key={index} delay={index * 100}>
                    <FeatureCard feature={feature} size="sm" />
                  </FadeUp>
                ))}
              </div>
            </div>
          </MainContainer>
        </section>
      )}

      {where_we_work.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <SectionHeader data={where_we_work} />

              <FadeUp>
                <div className="grid grid-cols-2 md:grid-cols-5">
                  {where_we_work.office_gallery.map((image, index) => (
                    <div
                      key={index}
                      className={`${(index === 0 || index === 2) && "md:col-span-2"} ${index === 1 && "md:col-span-1"} ${(index === 3 || index === 5) && "md:col-span-1 "} ${index === 4 && "md:col-span-3 md:h-130 md:-translate-y-26 md:p-6"} p-2 sm:p-3 h-70 md:h-100 bg-body rounded-2xl ${index === 3 && "md:pr-0"} ${index === 5 && "md:pl-0"}`}
                    >
                      <ImageFallback
                        src={image}
                        alt={`Office image ${index + 1}`}
                        className="w-full h-full object-cover rounded-2xl"
                        width={800}
                        height={600}
                      />
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>
          </MainContainer>
        </section>
      )}
      {benefits.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <SectionHeader data={benefits} />
              <div className="grid lg:grid-cols-3 gap-6">
                {benefits.features.map((feature, index) => (
                  <FadeUp key={index} delay={index * 100}>
                    <FeatureCard feature={feature} size="sm" />
                  </FadeUp>
                ))}
              </div>
            </div>
          </MainContainer>
        </section>
      )}

      <JobListing job_listing={job_listing!} careers={careers} />
      <FAQ data={faqs} />
      <CallToAction data={callToAction} />
    </>
  );
};

export default CareersPage;
