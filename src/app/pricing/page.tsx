
import FadeUp from "@/components/FadeUp";
import MainContainer from "@/components/MainContainer";
import PricingSwitch from "@/components/PricingSwitch";
import { getListPage } from "@/lib/contentParser";
import CallToAction from "@/partials/CallToAction";
import FAQ from "@/partials/FAQ";
import PageHeader from "@/partials/PageHeader";
import SectionHeader from "@/partials/SectionHeader";
import SeoMeta from "@/partials/SeoMeta";
import Testimonials from "@/partials/Testimonials";
import TrustedClients from "@/partials/TrustedClients";
import { RegularPage } from "@/types";

interface PricingPageData extends RegularPage {
  frontmatter: RegularPage["frontmatter"] & {
    compare_pricing: {
      enable: boolean;
      title: string;
      plans: {
        id: string;
        title: string;
        price: string;
        highlight?: boolean;
      }[];
      features: {
        title: string;
        starter: boolean | string;
        pro: boolean | string;
        enterprise: boolean | string;
      }[];
    };
  };
}

const PricingPage = () => {
  const data: PricingPageData = getListPage("pricing/_index.md");
  const { frontmatter } = data;
  const {
    title,
    meta_title,
    description,
    image,
    page_header,
    compare_pricing,
  } = frontmatter;
  const pricing = getListPage("sections/pricing.md");
  const trustedClients = getListPage("sections/trusted-clients.md");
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
      <PageHeader page_header={page_header!}>
         <PricingSwitch data={pricing.frontmatter} />
      </PageHeader>
      <TrustedClients data={trustedClients} />
      {compare_pricing.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <SectionHeader data={compare_pricing} />

              <FadeUp>
                {/* Desktop / tablet: table with horizontal scroll if needed */}
                <div className="hidden md:block overflow-x-auto">
                  <div className="min-w-180 relative flex w-full bg-light border border-border rounded-xl text-text-dark overflow-hidden">
                    <table className="min-w-full border-collapse">
                      <thead>
                        <tr className="text-lg">
                          <th className="p-6 text-left font-medium border-r border-border w-1/4">
                            Features
                          </th>

                          {compare_pricing.plans.map((plan) => (
                            <th
                              key={plan.id}
                              className={`p-6 ${compare_pricing.plans[compare_pricing.plans.length - 1].id === plan.id ? "w-1/4" : "border-r border-border w-1/4"} ${plan.highlight ? "relative z-10 " : ""}`}
                            >
                              <div className="flex justify-between items-center px-2">
                                <span className="font-medium">
                                  {plan.title}
                                </span>
                                <span className="text-2xl font-bold">
                                  {plan.price}
                                </span>
                              </div>
                            </th>
                          ))}
                        </tr>
                      </thead>

                      <tbody className="text-sm">
                        {compare_pricing.features.map((feature, index) => (
                          <tr
                            key={feature.title}
                            className={index % 2 === 0 ? "bg-lighter" : ""}
                          >
                            <td className="p-5 border-t border-r border-border font-medium">
                              {feature.title}
                            </td>

                            {compare_pricing.plans.map((plan, i) => {
                              const val = (feature as any)[plan.id];
                              const isLast =
                                i === compare_pricing.plans.length - 1;
                              const cellClass = `p-5 border-t border-border ${isLast ? "" : "border-r "} text-center`;

                              let content: React.ReactNode = null;
                              if (val === true) content = "✓";
                              else if (val === false)
                                content = (
                                  <span className="text-gray-400">✕</span>
                                );
                              else content = val;

                              return (
                                <td
                                  key={plan.id}
                                  className={
                                    cellClass +
                                    (typeof content === "string" &&
                                    content === "✓"
                                      ? " text-xl"
                                      : "") +
                                    (plan.highlight ? " relative z-10" : "")
                                  }
                                >
                                  {content}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Mobile: stacked cards per plan */}
                <div className="md:hidden grid gap-4">
                  {compare_pricing.plans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`bg-light border border-border rounded-xl p-4 ${plan.highlight ? "relative z-10 shadow-md" : ""}`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="font-medium">{plan.title}</div>
                        <div className="text-2xl font-bold">{plan.price}</div>
                      </div>

                      <ul className="space-y-2 text-sm">
                        {compare_pricing.features.map((feature) => {
                          const val = (feature as any)[plan.id];
                          let content: React.ReactNode = null;
                          if (val === true) content = "✓";
                          else if (val === false)
                            content = <span className="text-gray-400">✕</span>;
                          else content = val;

                          return (
                            <li
                              key={feature.title}
                              className="flex justify-between border-t border-border pt-3"
                            >
                              <span className="font-medium">
                                {feature.title}
                              </span>
                              <span
                                className={`${typeof content === "string" && content === "✓" ? "text-xl" : ""}`}
                              >
                                {content}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </FadeUp>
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

export default PricingPage;
