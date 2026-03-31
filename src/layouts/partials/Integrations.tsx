import MainContainer from "@/components/MainContainer";
import SectionHeader from "./SectionHeader";
import IntegrationsTools from "@/components/IntegrationsTools";

interface PageData {
  notFound?: boolean;
  content?: string;
  frontmatter: {
    enable: boolean;
    title: string;
    badge?: string;
    integration_list: { name: string; icon: string }[];
  };
}

const Integrations = ({ data }: { data: PageData }) => {
  const iconList = data.frontmatter.integration_list;
  const duplicateIcons = iconList.concat(iconList);
  return (
    <section>
      <MainContainer className="section ">
        <div className="container">
          <SectionHeader data={data.frontmatter} />

          {/* Tools */}
          <div>
            <IntegrationsTools rotating_icons={duplicateIcons} />
          </div>
        </div>
      </MainContainer>
    </section>
  );
};

export default Integrations;
