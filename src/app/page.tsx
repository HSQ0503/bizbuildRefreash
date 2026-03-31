import FeatureCard from "@/components/FeatureCard";
import MainContainer from "@/components/MainContainer";
import PowerfulFeatures from "@/partials/PowerfulFeatures";
import TrustedClients from "@/partials/TrustedClients";
import { getListPage } from "@/lib/contentParser";
import CallToAction from "@/partials/CallToAction";
import Hero from "@/partials/Hero";
import SectionHeader from "@/partials/SectionHeader";
import SeoMeta from "@/partials/SeoMeta";
import { CommonSection, Feature } from "@/types";
import Pricing from "@/partials/Pricing";
import Testimonials from "@/partials/Testimonials";
import FAQ from "@/partials/FAQ";
import Integrations from "@/partials/Integrations";
import Solutions from "@/partials/Solutions";
import FadeUp from "@/components/FadeUp";

const Home = () => {
  const homepage = getListPage("homepage/_index.md");
  const trustedClients = getListPage("sections/trusted-clients.md");
  const powerfulFeatures = getListPage("sections/powerful-features.md");
  const solutions = getListPage("sections/solutions.md");
  const integrations = getListPage("sections/integrations.md");
  const pricing = getListPage("sections/pricing.md");
  const testimonial = getListPage("sections/testimonial.md");
  const faqs = getListPage("sections/faq.md");
  const callToAction = getListPage("sections/call-to-action.md");
  const { frontmatter } = homepage;
  const {
    financial_chaos,
    how_it_works,
  }: {
    financial_chaos: CommonSection;
    how_it_works: CommonSection;
  } = frontmatter;

  return (
    <>
      <SeoMeta />
      <Hero />
      <TrustedClients data={trustedClients} />
      {financial_chaos.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <SectionHeader data={financial_chaos} />
              <div className="grid lg:grid-cols-3 gap-6">
                {financial_chaos.features.map(
                  (feature: Feature, index: number) => (
                    <FadeUp key={index} delay={index * 100}>
                      <FeatureCard feature={feature} />
                    </FadeUp>
                  ),
                )}
              </div>
            </div>
          </MainContainer>
        </section>
      )}
      <PowerfulFeatures data={powerfulFeatures} />

      {how_it_works.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <SectionHeader data={how_it_works} />
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {how_it_works.features.map(
                  (feature: Feature, index: number) => (
                    <FadeUp key={index} delay={index * 100}>
                      <FeatureCard key={index} feature={feature} size="sm" />
                    </FadeUp>
                  ),
                )}
              </div>
            </div>
          </MainContainer>
        </section>
      )}
      <Solutions data={solutions} />
      <Integrations data={integrations} />
      <Pricing data={pricing} />
      <Testimonials data={testimonial} />
      <FAQ data={faqs} />
      <CallToAction data={callToAction} />
    </>
  );
};

export default Home;
