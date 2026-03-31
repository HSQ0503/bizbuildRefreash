import FadeUp from "@/components/FadeUp";
import FeatureCard from "@/components/FeatureCard";
import FeatureIcon from "@/components/FeatureIcon";
import MainContainer from "@/components/MainContainer";
import ImageFallback from "@/helpers/ImageFallback";
import { getListPage } from "@/lib/contentParser";
import { markdownify } from "@/lib/utils/textConverter";
import CallToAction from "@/partials/CallToAction";
import FAQ from "@/partials/FAQ";
import Integrations from "@/partials/Integrations";
import PageHeader from "@/partials/PageHeader";
import PowerfulFeatures from "@/partials/PowerfulFeatures";
import SectionHeader from "@/partials/SectionHeader";
import SeoMeta from "@/partials/SeoMeta";
import Testimonials from "@/partials/Testimonials";
import { CommonSection, RegularPage } from "@/types";
interface FeaturePageData extends RegularPage {
  frontmatter: RegularPage["frontmatter"] & {
    grade_security: CommonSection;
    applications_coverage: {
      enable: boolean;
      title: string;
      content: string;
      icon: string;
      image: string;
      list: {
        title: string;
        content: string;
      }[];
    };
  };
}
const Features = () => {
  const data: FeaturePageData = getListPage("features/_index.md");
  const { frontmatter } = data;
  const {
    title,
    meta_title,
    description,
    image,
    page_header,
    grade_security,
    applications_coverage,
  } = frontmatter;
  const powerfulFeatures = getListPage("sections/powerful-features.md");
  const integrations = getListPage("sections/integrations.md");
  const testimonial = getListPage("sections/testimonial.md");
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

      <PowerfulFeatures data={powerfulFeatures} isHeader={false} />
      {grade_security?.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <SectionHeader data={grade_security} />
              {grade_security.features && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {grade_security.features.map((feature, index) => (
                    <FadeUp key={index} delay={index * 100}>
                      <FeatureCard feature={feature} size="sm" />
                    </FadeUp>
                  ))}
                </div>
              )}
            </div>
          </MainContainer>
        </section>
      )}
      <Integrations data={integrations} />

      {applications_coverage.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <FadeUp>
                <div className={`p-10 rounded-2xl bg-lighter card-shadow `}>
                <div className="grid lg:grid-cols-2 items-center gap-y-12">
                  <div className="lg:pr-10">
                    <FeatureIcon
                      icon={applications_coverage.icon}
                      title={applications_coverage.title}
                    />
                    <h3
                      className="mb-4 has-em text-h2 mt-8"
                      dangerouslySetInnerHTML={markdownify(
                        applications_coverage.title,
                      )}
                    />
                    <p className="text-lg xl:w-4/5">
                      {applications_coverage.content}
                    </p>

                    <ul className="grid xl:grid-cols-2 mt-8 gap-5">
                      {applications_coverage.list.map((item, index) => (
                        <li
                          key={index}
                          className="inline-block p-4 rounded-xl border border-border/70 bg-light/30"
                        >
                          <h4 className="text-lg mb-2">{item.title}</h4>
                          <p className="text-sm text-text-dark">
                            {item.content}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <ImageFallback
                      src={applications_coverage.image || ""}
                      alt={applications_coverage.title || "Feature Image"}
                      width={680}
                      height={520}
                      className="w-full h-auto object-cover rounded-2xl"
                    />
                  </div>
                </div>
              </div>
              </FadeUp>
            </div>
          </MainContainer>
        </section>
      )}
      <Testimonials data={testimonial} />
      <FAQ data={faqs} />
      <CallToAction data={callToAction} />
    </>
  );
};

export default Features;
