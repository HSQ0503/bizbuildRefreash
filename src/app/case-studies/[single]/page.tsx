import FadeUp from "@/components/FadeUp";
import MainContainer from "@/components/MainContainer";
import ImageFallback from "@/helpers/ImageFallback";
import MDXContent from "@/helpers/MDXContent";
import { getListPage, getSinglePage } from "@/lib/contentParser";
import { plainify } from "@/lib/utils/textConverter";

import CallToAction from "@/partials/CallToAction";
import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import { CaseStudyType } from "@/types";

// remove dynamicParams
export const dynamicParams = false;

// generate static params
export const generateStaticParams: () => { single: string }[] = () => {
  const case_studies: CaseStudyType[] = getSinglePage("case-studies");

  const paths = case_studies.map((case_study) => ({
    single: case_study.slug!,
  }));

  return paths;
};

const CaseStudySingle = async (props: {
  params: Promise<{ single: string }>;
}) => {
  const params = await props.params;
  const case_studies: CaseStudyType[] = getSinglePage("case-studies");
  const case_study = case_studies.filter(
    (page) => page.slug === params.single,
  )[0];
  const { frontmatter, content } = case_study;
  const { title, meta_title, description, image, company_info } = frontmatter;
  const callToAction = getListPage("sections/call-to-action.md");

  return (
    <>
      <SeoMeta
        title={title}
        meta_title={meta_title}
        description={description}
        image={image}
      />
      <PageHeader
        page_header={{
          title: title,
          badge: company_info?.name,
          subtitle: plainify(content || ""),
        }}
      >
        {/* Meta Data */}
       <FadeUp>
         <ul className="grid sm:grid-cols-2 lg:grid-cols-4 items-center gap-4 w-full xl:w-[90%] mx-auto ">
          <li className="py-4 px-6 rounded-lg border border-border ">
            <span className="inline-block mb-2 text-gray/80">Industry</span>
            <p className="text-xl font-medium">{company_info?.industry}</p>
          </li>
          <li className="py-4 px-6 rounded-lg border border-border ">
            <span className="inline-block mb-2 text-gray/80">Company Size</span>
            <p className="text-xl font-medium">{company_info?.company_size}</p>
          </li>
          <li className="py-4 px-6 rounded-lg border border-border ">
            <span className="inline-block mb-2 text-gray/80">Timeline</span>
            <p className="text-xl font-medium">{company_info?.timeline}</p>
          </li>
          <li className="py-4 px-6 rounded-lg border border-border ">
            <span className="inline-block mb-2 text-gray/80">Product Used</span>
            <p className="text-xl font-medium">{company_info?.used}</p>
          </li>
        </ul>
       </FadeUp>

       <FadeUp>
         <div className="h-96 lg:h-110 w-full mt-16 relative overflow-hidden">
          {/* dark overlay */}
          <div className="absolute inset-0 bg-dark/40 rounded-2xl z-1" />
          <ImageFallback
            src={frontmatter.image || ""}
            alt={frontmatter.title || "Blog Image"}
            width={1200}
            height={600}
            className="w-full h-full object-cover rounded-2xl absolute inset-0"
          />
          {/* Logo */}
          <div className="bg-light/50 px-8 py-6 rounded-xl absolute top-1/2 left-1/2 -translate-1/2 z-10">
            <ImageFallback
              src={company_info?.logo || ""}
              alt={company_info?.name || "Company Logo"}
              width={160}
              height={50}
              className="w-40 object-contain"
            />
          </div>
        </div>
       </FadeUp>
      </PageHeader>

      <section>
        <MainContainer className="section">
          <div className="container">
            <div className=" p-10 sm:px-20 sm:py-15 rounded-2xl border border-border bg-lighter">
              <div className="content">
                <MDXContent content={content || ""} />
              </div>
            </div>
          </div>
        </MainContainer>
      </section>

      <CallToAction data={callToAction} />
    </>
  );
};

export default CaseStudySingle;
