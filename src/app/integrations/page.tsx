import IntegrationsPage from "@/components/IntegrationsPage";
import { getListPage } from "@/lib/contentParser";
import CallToAction from "@/partials/CallToAction";
import FAQ from "@/partials/FAQ";
import SeoMeta from "@/partials/SeoMeta";
import { RegularPage } from "@/types";


export type IntegrationsType = {
  name: string;
  content: string;
  logo: string;
  link: string;
  category: string;
};
interface IntegrationsPageData extends RegularPage {
  frontmatter: RegularPage["frontmatter"] & {
    integration_list: Array<IntegrationsType>;
  };
}

const Integrations = () => {
  const data: IntegrationsPageData = getListPage("integrations/_index.md");
  const { frontmatter } = data;
  const {
    title,
    meta_title,
    description,
    image,
    page_header,
    integration_list,
  } = frontmatter;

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

      <IntegrationsPage
        page_header={page_header!}
        integration_list={integration_list}
      />

      <FAQ data={faqs} />
      <CallToAction data={callToAction} />
    </>
  );
};

export default Integrations;
