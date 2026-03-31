import { TrustedClientType } from "@/types";
import MainContainer from "../components/MainContainer";
import ImageFallback from "@/helpers/ImageFallback";
import FadeUp from "@/components/FadeUp";
interface PageData {
  notFound?: boolean;
  content?: string;
  frontmatter: TrustedClientType;
}
const TrustedClients = ({ data }: { data: PageData }) => {
  return data.frontmatter.enable ? (
    <section>
      <MainContainer className="section">
        <div className="container">
          <h2 className="text-h4 text-center mb-9" data-aos="fade-up-sm">
            {data.frontmatter.title}
          </h2>

          <div className="flex justify-center gap-2 flex-wrap">
            {data.frontmatter.client_list.map((client, index) => (
              <FadeUp key={index} delay={index * 100}>
                <a
                  href={client.link}
                  className="py-8 sm:py-12 px-6 sm:px-8 bg-lighter rounded-xl inline-block hover:shadow transition-shadow duration-300"
                >
                  <ImageFallback
                    src={client.logo}
                    alt={client.name}
                    width={200}
                    height={40}
                    className="max-w-35 sm:max-w-45 object-contain"
                  />
                </a>
              </FadeUp>
            ))}
          </div>
        </div>
      </MainContainer>
    </section>
  ) : null;
};

export default TrustedClients;
