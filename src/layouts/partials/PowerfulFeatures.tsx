import { PageHeaderType, Feature } from "@/types";
import MainContainer from "../components/MainContainer";
import SectionHeader from "@/partials/SectionHeader";
import FeatureImageCardFull from "../components/FeatureImageCardFull";
import FeatureImageCard from "../components/FeatureImageCard";
import FadeUp from "@/components/FadeUp";

interface PageData {
  notFound?: boolean;
  content?: string;
  frontmatter: PageHeaderType & {
    features: Feature[];
  };
}
const PowerfulFeatures = ({
  data,
  isHeader = true,
}: {
  data: PageData;
  isHeader?: boolean;
}) => {
  return (
    data.frontmatter.enable && (
      <section>
        <MainContainer className="section">
          <div className="container">
            {isHeader && <SectionHeader data={data.frontmatter} />}
            <FadeUp>
              <div className="grid md:grid-cols-2 gap-5">
                {data.frontmatter.features.map((feature, index) =>
                  feature.bullet_list ? (
                    <FeatureImageCardFull
                      key={index}
                      className="bg-light md:col-span-2 border border-transparent hover:border-primary transition-all duration-300"
                      data={feature}
                    />
                  ) : (
                    <FeatureImageCard
                      key={index}
                      data={feature}
                      className="bg-light md:col-span-1 border border-transparent hover:border-primary transition-all duration-300"
                    />
                  ),
                )}
              </div>
            </FadeUp>
          </div>
        </MainContainer>
      </section>
    )
  );
};

export default PowerfulFeatures;
