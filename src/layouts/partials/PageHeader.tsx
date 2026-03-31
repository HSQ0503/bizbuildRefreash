import Badge from "@/components/Badge";
import Button from "@/components/Button";
import MainContainer from "@/components/MainContainer";
import PageHeaderShape from "@/components/SVG/PageHeaderShape";
import { markdownify } from "@/lib/utils/textConverter";
import { PageHeaderType } from "@/types";

const PageHeader = ({
  page_header,
  children,
}: {
  page_header: PageHeaderType;
  children?: React.ReactNode;
}) => {
  return (
    <section className="relative">
      <div className="w-full h-full absolute top-0 right-0 overflow-hidden -z-1">
        <PageHeaderShape />
      </div>

      <MainContainer className="pb-30 pt-50">
        <div className="container">
          <div className="flex flex-col justify-center">
            <div className="lg:w-4/6 lg:mx-auto text-center">
              {page_header?.badge && <Badge>{page_header.badge}</Badge>}
              <h1
                dangerouslySetInnerHTML={markdownify(page_header.title)}
                className="mt-7.5 mb-4 has-em price-tag active text-h2 sm:text-h1"
              />
              <p className="mb-8 text-xl md:w-4/5 mx-auto line-clamp-2 price-tag active">
                {page_header.subtitle}
              </p>
            </div>

            {children ? (
              children
            ) : (
              <div className="flex items-center justify-center gap-4 flex-wrap price-tag active">
                {page_header.button_primary &&
                  page_header.button_primary.enable && (
                    <Button
                      href={page_header.button_primary.link}
                      classNames="btn btn-primary font-medium"
                    >
                      {page_header.button_primary.label}
                    </Button>
                  )}
                {page_header.button_secondary &&
                  page_header.button_secondary.enable && (
                    <Button
                      href={page_header.button_secondary.link}
                      classNames="btn btn-secondary font-medium"
                      variant="secondary"
                    >
                      {page_header.button_secondary.label}
                    </Button>
                  )}
              </div>
            )}
          </div>
        </div>
      </MainContainer>
    </section>
  );
};

export default PageHeader;
