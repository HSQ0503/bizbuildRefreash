import DateCategory from "@/components/DateCategory";
import FadeUp from "@/components/FadeUp";
import LatestArticles from "@/components/LatestArticles";
import config from "@/config/config.json";
import ImageFallback from "@/helpers/ImageFallback";
import { getListPage, getSinglePage } from "@/lib/contentParser";
import { sortByDate } from "@/lib/utils/sortFunctions";
import { markdownify } from "@/lib/utils/textConverter";
import CallToAction from "@/partials/CallToAction";
import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import { Post } from "@/types";
import Link from "next/link";
const { blog_folder } = config.settings;

// for all regular pages
const Posts = () => {
  const postIndex = getListPage(`${blog_folder}/_index.md`);
  const { title, meta_title, description, image, page_header } =
    postIndex.frontmatter;
  const posts: Post[] = getSinglePage(blog_folder);

  const sortedPosts = sortByDate(posts);
  const featuredPosts = sortedPosts.filter((post) => post.frontmatter.featured);
  const notFeaturedPosts = sortedPosts.filter(
    (post) => !post.frontmatter.featured,
  );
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
        <FadeUp>
          <div className="grid lg:grid-cols-2 gap-6">
            {featuredPosts.slice(0, 3).map((post, index) =>
              index === 0 ? (
                <div key={index} className="xl:row-span-2">
                  <div className="p-8 border border-border hover:border-primary transition-all duration-300 rounded-2xl h-full bg-lighter">
                    <div className="mb-10">
                      <DateCategory
                        category={post.frontmatter.category}
                        date={post.frontmatter.date!}
                      />
                      <Link
                        href={"/blog/" + post.slug}
                        className="text-h4 font-semibold font-primary leading-tight hover:text-primary transition duration-300"
                        dangerouslySetInnerHTML={markdownify(
                          post.frontmatter.title,
                        )}
                      />
                    </div>

                    <ImageFallback
                      src={post.frontmatter.image || ""}
                      alt={post.frontmatter.title || "Blog Image"}
                      width={800}
                      height={600}
                      className="w-full h-80 lg:h-92.5 object-cover rounded-2xl"
                    />
                  </div>
                </div>
              ) : (
                <div
                  key={index}
                  className="p-8 border border-border hover:border-primary transition-all duration-300 rounded-2xl bg-lighter grid xl:grid-cols-2 gap-6 "
                >
                  <div>
                    <DateCategory
                      category={post.frontmatter.category}
                      date={post.frontmatter.date!}
                    />
                    <Link
                      href={"/blog/" + post.slug}
                      className="text-h5 font-semibold font-primary leading-tight hover:text-primary transition duration-300"
                      dangerouslySetInnerHTML={markdownify(
                        post.frontmatter.title,
                      )}
                    />
                  </div>
                  <ImageFallback
                    src={post.frontmatter.image || ""}
                    alt={post.frontmatter.title || "Blog Image"}
                    width={400}
                    height={300}
                    className="w-full h-80 lg:h-full object-cover rounded-2xl"
                  />
                </div>
              ),
            )}
          </div>
        </FadeUp>
      </PageHeader>

      <LatestArticles posts={notFeaturedPosts} />

      <CallToAction data={callToAction} />
    </>
  );
};

export default Posts;
