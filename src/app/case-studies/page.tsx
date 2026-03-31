import CaseStudyCard from "@/components/CaseStudyCard";
import FadeUp from "@/components/FadeUp";
import MainContainer from "@/components/MainContainer";
import { getListPage, getSinglePage } from "@/lib/contentParser";
import CallToAction from "@/partials/CallToAction";
import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";

const CaseStudies = () => {
  const caseIndex = getListPage(`case-studies/_index.md`);
  const { title, meta_title, description, image, page_header } =
    caseIndex.frontmatter;

  const allCaseStudies = getSinglePage("case-studies");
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

      <section>
        <MainContainer className="section">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allCaseStudies.map((caseStudy) => (
                <FadeUp key={caseStudy.slug}>
                  <CaseStudyCard caseStudy={caseStudy} />
                </FadeUp>
              ))}
            </div>
          </div>
        </MainContainer>
      </section>

      <CallToAction data={callToAction} />
    </>
  );
};

export default CaseStudies;
