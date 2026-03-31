import FadeUp from "@/components/FadeUp";
import MainContainer from "@/components/MainContainer";
import MDXContent from "@/helpers/MDXContent";
import { getListPage } from "@/lib/contentParser";
import dateFormat from "@/lib/utils/dateFormat";
import CallToAction from "@/partials/CallToAction";
import FAQ from "@/partials/FAQ";
import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import { RegularPage } from "@/types";
interface ChangelogPageData extends RegularPage {
  frontmatter: RegularPage["frontmatter"] & {
    changelog_list: {
      title: string;
      version: string;
      date: string;
      changes: string;
    }[];
  };
}
const Changelog = () => {
  const data: ChangelogPageData = getListPage("changelog/_index.md");
  const { frontmatter } = data;
  const { title, meta_title, description, image, page_header } = frontmatter;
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
      <PageHeader page_header={page_header!}></PageHeader>

      <section>
        <MainContainer className="section">
          <div className="container">
            <div className="flex flex-col gap-y-8">
              {frontmatter.changelog_list.map((item, index) => (
                <FadeUp key={index} delay={index * 50}>
                  <div className="p-10 sm:p-16 border border-border rounded-2xl bg-light grid sm:grid-cols-6 gap-y-6">
                    <div className="col-span-2">
                      <p>Version: {item.version}</p>
                      <p>- {dateFormat(item.date)}</p>
                    </div>
                    <div className="col-span-4">
                      <h3 className="mb-10">{item.title}</h3>
                      <div className="content">
                        <MDXContent content={item.changes} />
                      </div>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </MainContainer>
      </section>

      <FAQ data={faqs} />
      <CallToAction data={callToAction} />
    </>
  );
};

export default Changelog;
