import Button from "@/components/Button";
import MainContainer from "@/components/MainContainer";
import PageHeaderShape from "@/components/SVG/PageHeaderShape";
import SeoMeta from "@/partials/SeoMeta";

const NotFound = async () => {
  return (
    <>
      <SeoMeta title={"Page Not Found"} />
      <section className="relative">
        <div className="w-full h-full absolute top-0 right-0 overflow-hidden -z-1">
          <PageHeaderShape />
        </div>
        <MainContainer className="section pt-40">
          <div className="container">
            <div className="flex flex-col justify-center items-center text-center">
              <div className="text-center">
                <h1 className="text-404">404</h1>
                <h2 className="h2 mb-4">Opps. Page Not Found!</h2>
                <p className="text-text-dark/70 text-xl w-3/5 mx-auto">
                  It looks like the page you’re looking for doesn’t exist or
                  might have been moved. Don’t worry, let’s get you back on
                  track!
                </p>
                <Button href="/" classNames="btn btn-primary mt-8 ">
                  Back to home
                </Button>
              </div>
            </div>
          </div>
        </MainContainer>
      </section>
    </>
  );
};

export default NotFound;
