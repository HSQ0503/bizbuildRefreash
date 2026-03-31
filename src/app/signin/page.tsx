import MainContainer from "@/components/MainContainer";
import SignIn from "@/components/SignIn";
import PageHeaderShape from "@/components/SVG/PageHeaderShape";
import DynamicIcon from "@/helpers/DynamicIcon";
import { getListPage } from "@/lib/contentParser";
import SeoMeta from "@/partials/SeoMeta";
import { RegularPage } from "@/types";
import Link from "next/link";

const SignInPage = () => {
  const data: RegularPage = getListPage("signin/_index.md");
  const { frontmatter } = data;
  const { title, meta_title, description, image, page_header } = frontmatter;
  const common_css =
    "bg-light w-full py-3.5 font-medium flex justify-center items-center gap-2 hover:bg-light/80 transition";
  return (
    <>
      <SeoMeta
        title={title}
        meta_title={meta_title}
        description={description}
        image={image}
      />
      <section className="relative">
        <div className="w-full h-full absolute top-0 right-0 overflow-hidden -z-1">
          <PageHeaderShape />
        </div>
        <MainContainer className="pb-30 pt-50">
          <div className="container">
            <div className="sm:w-4/5 md:w-3/5 mx-auto py-14 px-10 bg-lighter/70 rounded-2xl">
              <div className="text-center ">
                <h3 className="mb-2">{page_header?.title}</h3>
                <p className="text-lg">{page_header?.subtitle}</p>

                <div className="grid lg:grid-cols-2 gap-4 my-8">
                  {page_header?.button_primary?.enable && (
                    <Link
                      href={page_header.button_primary.link}
                      className={common_css}
                    >
                      <DynamicIcon
                        icon={page_header?.button_primary?.icon!}
                        className="text-2xl"
                      />
                      {page_header.button_primary.label}
                    </Link>
                  )}
                  {page_header?.button_secondary?.enable && (
                    <Link
                      href={page_header.button_secondary.link}
                      className={common_css}
                    >
                      <DynamicIcon
                        icon={page_header?.button_secondary?.icon!}
                        className="text-2xl"
                      />
                      {page_header.button_secondary.label}
                    </Link>
                  )}
                </div>

                <div className="flex items-center gap-3 w-full">
                  <span className="grow h-px bg-zinc"></span>
                  <p className="text-text whitespace-nowrap font-medium">
                    Or continue with
                  </p>
                  <span className="grow h-px bg-zinc"></span>
                </div>
              </div>
              <SignIn />
            </div>
          </div>
        </MainContainer>
      </section>
    </>
  );
};

export default SignInPage;
