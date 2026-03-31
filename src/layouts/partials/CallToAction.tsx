import Button from "@/components/Button";
import FadeUp from "@/components/FadeUp";
import MainContainer from "@/components/MainContainer";
import ImageFallback from "@/helpers/ImageFallback";
import { markdownify } from "@/lib/utils/textConverter";

import { Call_to_action } from "@/types";

interface PageData {
  notFound?: boolean;
  content?: string;
  frontmatter: Call_to_action;
}

const CallToAction = ({ data }: { data: PageData }) => {
  const {
    title,
    description,
    badge,
    button_secondary,
    button_outline,
    enable,
    image,
  } = data.frontmatter;
  return (
    <>
      {enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <div className="py-14 sm:py-20 flex flex-col justify-center items-center text-center px-6 sm:px-10 md:px-0 rounded-3xl corner-squircle relative overflow-hidden">
                <ImageFallback
                  src={image}
                  height={800}
                  width={1600}
                  className="absolute top-0 left-0 w-full h-full object-cover -z-1"
                  alt="Call to Action Background"
                />

                <div className="lg:w-4/5 xl:w-4/7 mx-auto">
                  <FadeUp>
                    {badge && (
                      <span className="inline-block text-primary font-medium">
                        {badge}
                      </span>
                    )}
                  </FadeUp>
                  <FadeUp delay={100}>
                    <h2
                      dangerouslySetInnerHTML={markdownify(title)}
                      className="mb-4 mt-2 text-text-light has-em"
                    />
                  </FadeUp>
                  <FadeUp delay={200}>
                    <p
                      dangerouslySetInnerHTML={markdownify(description)}
                      className="mb-12 text-text-light font-medium text-xl"
                    />
                  </FadeUp>
                  <FadeUp delay={300}>
                    <div className="flex items-center justify-center gap-4 flex-wrap">
                      {button_secondary && (
                        <Button
                          href={button_secondary.link}
                          classNames="btn btn-secondary font-medium"
                          variant="secondary"
                        >
                          {button_secondary.label}
                        </Button>
                      )}
                      {button_outline && (
                        <Button
                          href={button_outline.link}
                          classNames="btn btn-outline-secondary font-medium"
                          variant="outline-secondary"
                        >
                          {button_outline.label}
                        </Button>
                      )}
                    </div>
                  </FadeUp>
                </div>
              </div>
            </div>
          </MainContainer>
        </section>
      )}
    </>
  );
};

export default CallToAction;
