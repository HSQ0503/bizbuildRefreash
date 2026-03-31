import MainContainer from "@/components/MainContainer";
import { SlClock } from "react-icons/sl";
import { MdOutlineWork } from "react-icons/md";

import { getListPage, getSinglePage } from "@/lib/contentParser";

import { plainify } from "@/lib/utils/textConverter";
import CallToAction from "@/partials/CallToAction";
import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import { CareerType } from "@/types";
import { FaMap, FaWallet } from "react-icons/fa6";
import MDXContent from "@/helpers/MDXContent";
import ApplyForm from "@/components/ApplyForm";

// remove dynamicParams
export const dynamicParams = false;

// generate static params
export const generateStaticParams: () => { single: string }[] = () => {
  const careers: CareerType[] = getSinglePage("careers");

  const paths = careers.map((career) => ({
    single: career.slug!,
  }));

  return paths;
};

const PostSingle = async (props: { params: Promise<{ single: string }> }) => {
  const params = await props.params;
  const careers: CareerType[] = getSinglePage("careers");
  const career = careers.filter((page) => page.slug === params.single)[0];
  const { frontmatter, content } = career;
  const { title, meta_title, description, job_info } = frontmatter;
  const callToAction = getListPage("sections/call-to-action-career.md");

  return (
    <>
      <SeoMeta
        title={title}
        meta_title={meta_title}
        description={description}
      />
      <PageHeader
        page_header={{
          title: title,
          badge: "Career Details",
          subtitle: plainify(content || ""),
        }}
      >
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4  text-center price-tag active">
          <li className="bg-light border-border border rounded-lg flex flex-col justify-center items-center py-8 px-4 shadow-md">
            <SlClock className="text-3xl" />
            <span className="inline-block mt-6 mb-2">Employment Type</span>
            <strong className="text-lg">{job_info.employ_type}</strong>
          </li>
          <li className="bg-light border-border border rounded-lg flex flex-col justify-center items-center py-8 px-4 shadow-md">
            <MdOutlineWork className="text-3xl" />
            <span className="inline-block mt-6 mb-2">Experience</span>
            <strong className="text-lg">{job_info.experience}</strong>
          </li>
          <li className="bg-light border-border border rounded-lg flex flex-col justify-center items-center py-8 px-4 shadow-md">
            <FaWallet className="text-3xl" />
            <span className="inline-block mt-6 mb-2">Salary Range</span>
            <strong className="text-lg">{job_info.salary_range}</strong>
          </li>
          <li className="bg-light border-border border rounded-lg flex flex-col justify-center items-center py-8 px-4 shadow-md">
            <FaMap className="text-3xl" />
            <span className="inline-block mt-6 mb-2">Location</span>
            <strong className="text-lg">{job_info.location}</strong>
          </li>
        </ul>
      </PageHeader>

      <section>
        <MainContainer className="section">
          <div className="container">
            <div className="grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8">
                <div className="p-8 xl:p-14 rounded-2xl border border-border bg-lighter">
                  <div className="content">
                    <MDXContent content={content || ""} />
                  </div>
                </div>
              </div>
              <div className="lg:col-span-4">
                <div className="p-6 xl:p-8  rounded-2xl border border-border bg-lighter sticky top-0 xl:top-10">
                  <ApplyForm data={career} />
                </div>
              </div>
            </div>
          </div>
        </MainContainer>
      </section>
      <CallToAction data={callToAction} />
    </>
  );
};

export default PostSingle;
