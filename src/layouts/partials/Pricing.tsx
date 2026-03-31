import MainContainer from "@/components/MainContainer";
import { PageHeaderType, PricingType } from "@/types";
import SectionHeader from "./SectionHeader";
import PricingCard from "@/components/PricingCard";
import FadeUp from "@/components/FadeUp";

interface PageData {
  notFound?: boolean;
  content?: string;
  frontmatter: PageHeaderType & {
    pricing_plans: Array<PricingType>;
  };
}

const Pricing = ({ data }: { data: PageData }) => {
  const { enable, pricing_plans } = data.frontmatter;
  return (
    enable && (
      <section>
        <MainContainer className="section">
          <div className="container">
            <SectionHeader data={data.frontmatter} />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pricing_plans.map((plan, index) => (
                <FadeUp key={index} delay={index * 100}>
                  <PricingCard plan={plan} />
                </FadeUp>
              ))}
            </div>
          </div>
        </MainContainer>
      </section>
    )
  );
};

export default Pricing;
