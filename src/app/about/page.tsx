import CountUp from "@/components/CountUp";
import FadeUp from "@/components/FadeUp";
import FeatureCard from "@/components/FeatureCard";
import FeatureImageCardFull from "@/components/FeatureImageCardFull";
import MainContainer from "@/components/MainContainer";
import Member from "@/components/Member";
import ImageFallback from "@/helpers/ImageFallback";
import { getListPage } from "@/lib/contentParser";
import CallToAction from "@/partials/CallToAction";
import FAQ from "@/partials/FAQ";
import PageHeader from "@/partials/PageHeader";
import SectionHeader from "@/partials/SectionHeader";
import SeoMeta from "@/partials/SeoMeta";
import Testimonials from "@/partials/Testimonials";
import { CommonSection, RegularPage } from "@/types";

export type TeamMember = {
  name: string;
  designation: string;
  image: string;
};
interface AboutPageData extends RegularPage {
  frontmatter: RegularPage["frontmatter"] & {
    what_we_do: CommonSection;
    why_choose_us: {
      title: string;
      content: string;
      enable: boolean;
      features: {
        icon: string;
        title: string;
      }[];
    };
    core_value: CommonSection;
    our_team: {
      enable: boolean;
      title: string;
      subtitle: string;
      team_list: TeamMember[];
    };
    mission_vision: {
      enable: true;
      list: any[];
    };
    company_stats: {
      enable: boolean;
      list: {
        label: string;
        count: { prefix: string; suffix: string; value: number };
      }[];
    };
  };
}

const About = () => {
  const data: AboutPageData = getListPage("about/_index.md");
  const { frontmatter } = data;
  const {
    title,
    meta_title,
    description,
    image,
    page_header,
    what_we_do,
    why_choose_us,
    core_value,
    our_team,
    mission_vision,
    company_stats,
  } = frontmatter;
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
      <section>
        <MainContainer className="section">
          {mission_vision.enable && (
            <div className="container">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {mission_vision.list.map((item, index) => (
                  <div
                    key={index}
                    data-aos="fade-up"
                    data-aos-delay={index * 30}
                    className={index === 1 ? "lg:col-span-2 sm:row-span-2" : ""}
                  >
                    {item.image ? (
                      <ImageFallback
                        src={item.image}
                        className="w-full h-full object-cover rounded-3xl corner-squircle"
                        alt="feature"
                        width={1200}
                        height={800}
                      />
                    ) : (
                      <FeatureCard
                        feature={item}
                        size="sm"
                        className="bg-light!"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          {company_stats.enable && (
            <div className="container pt-10">
              <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {company_stats.list.map((stat, index) => (
                  <FadeUp key={index} delay={index * 100}>
                    <div className="bg-light py-6 text-center rounded-xl">
                      <h3 className="text-h2 mb-2 font-bold">
                        {stat.count.suffix}
                        <CountUp value={stat.count.value} />
                        {stat.count.prefix}
                      </h3>
                      <p className="text-xl font-medium">{stat.label}</p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          )}
        </MainContainer>
      </section>
      {what_we_do?.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <SectionHeader data={what_we_do} />
              {what_we_do.features && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {what_we_do.features.map((feature, index) => (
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

      {why_choose_us?.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <FadeUp>
                <FeatureImageCardFull
                  data={why_choose_us}
                  className="bg-lighter border border-border hover:border-primary transition-all duration-300"
                />
              </FadeUp>
            </div>
          </MainContainer>
        </section>
      )}

      {core_value?.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <SectionHeader data={core_value} />
              {core_value.features && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {core_value.features.map((feature, index) => (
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
      {our_team?.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <SectionHeader data={our_team} />
              {/* Team Members */}
              <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {our_team.team_list.map((member: TeamMember, index) => (
                  <FadeUp key={index} delay={index * 100}>
                    <Member data={member} />
                  </FadeUp>
                ))}
              </div>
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

export default About;
