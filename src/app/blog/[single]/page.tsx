import DateCategory from "@/components/DateCategory";
import FadeUp from "@/components/FadeUp";
import MainContainer from "@/components/MainContainer";
import config from "@/config/config.json";
import ImageFallback from "@/helpers/ImageFallback";
import MDXContent from "@/helpers/MDXContent";
import { getListPage, getSinglePage } from "@/lib/contentParser";
import dateFormat from "@/lib/utils/dateFormat";
import readingTime from "@/lib/utils/readingTime";
import similarItems from "@/lib/utils/similarItems";
import { plainify } from "@/lib/utils/textConverter";
import CallToAction from "@/partials/CallToAction";
import PageHeader from "@/partials/PageHeader";
import SectionHeader from "@/partials/SectionHeader";
import SeoMeta from "@/partials/SeoMeta";
import { Post } from "@/types";
import Link from "next/link";

const { blog_folder } = config.settings;

// remove dynamicParams
export const dynamicParams = false;

// generate static params
export const generateStaticParams: () => { single: string }[] = () => {
  const posts: Post[] = getSinglePage(blog_folder);

  const paths = posts.map((post) => ({
    single: post.slug!,
  }));

  return paths;
};

const PostSingle = async (props: { params: Promise<{ single: string }> }) => {
  const params = await props.params;
  const posts: Post[] = getSinglePage(blog_folder);
  const post = posts.filter((page) => page.slug === params.single)[0];

  const { frontmatter, content } = post;
  const { title, meta_title, description, image, author, date, category } =
    frontmatter;
  const callToAction = getListPage("sections/call-to-action.md");
  const similarPosts = similarItems(post, posts, post.slug!);
  const recentPost = posts
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date || "").getTime() -
        new Date(a.frontmatter.date || "").getTime(),
    )
    .filter((p) => p.slug !== post.slug);

  return (
    <>
      <SeoMeta
        title={title}
        meta_title={meta_title}
        description={description}
        image={image}
      />
      <PageHeader
        page_header={{
          title: title,
          badge: "Blog Details",
          subtitle: plainify(content || ""),
        }}
      >
        {/* Meta Data */}
        <FadeUp>
          <ul className="grid grid-cols-2 lg:grid-cols-4 items-center gap-4 w-full xl:w-[90%] mx-auto translate-y-4">
            <li className="py-4 px-6 rounded-lg border border-border ">
              <span className="inline-block mb-2 text-gray/80">Author</span>
              <p className="text-xl font-medium">{author}</p>
            </li>
            <li className="py-4 px-6 rounded-lg border border-border ">
              <span className="inline-block mb-2 text-gray/80">Category</span>
              <p className="text-xl font-medium">{category}</p>
            </li>
            <li className="py-4 px-6 rounded-lg border border-border ">
              <span className="inline-block mb-2 text-gray/80">Read Time</span>
              <p className="text-xl font-medium">{readingTime(content!)}</p>
            </li>
            <li className="py-4 px-6 rounded-lg border border-border ">
              <span className="inline-block mb-2 text-gray/80">
                Last updated
              </span>
              <p className="text-xl font-medium">{dateFormat(date!)}</p>
            </li>
          </ul>
        </FadeUp>

        <FadeUp>
          <ImageFallback
            src={frontmatter.image || ""}
            alt={frontmatter.title || "Blog Image"}
            width={1200}
            height={600}
            className="w-full h-96 lg:h-130 object-cover rounded-t-2xl translate-y-30"
          />
        </FadeUp>
      </PageHeader>

      <section>
        <MainContainer className="section">
          <div className="container">
            <div className="grid lg:grid-cols-12 gap-9">
              <div className="lg:col-span-8">
                <div className="p-8 sm:p-14 rounded-2xl border border-border bg-lighter">
                  <div className="content">
                    <MDXContent content={content || ""} />
                  </div>
                </div>
              </div>
              <div className="lg:col-span-4">
                <div className="p-6 rounded-2xl border border-border bg-lighter sticky top-20">
                  <h3 className="text-h4 mb-6">Recent blog post</h3>

                  <div className="flex md:flex-row flex-col lg:flex-col gap-2">
                    {recentPost.slice(0, 3).map((post) => (
                      <Link
                        href={`/blog/${post.slug}`}
                        key={post.slug}
                        className="bg-light/50 p-4 grid 2xl:grid-cols-6 group gap-y-4"
                      >
                        <div className="2xl:col-span-4">
                          <DateCategory
                            date={post.frontmatter.date!}
                            category={post.frontmatter.category!}
                          />
                          <h4 className="text-base line-clamp-2 font-semibold group-hover:text-primary transition-colors duration-300">
                            {post.frontmatter.title}
                          </h4>
                        </div>
                        <div className="2xl:col-span-2">
                          <ImageFallback
                            src={post.frontmatter.image || ""}
                            alt={post.frontmatter.title || "Blog Image"}
                            width={620}
                            height={500}
                            className="w-full h-50 md:h-24 object-cover rounded-lg"
                          />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MainContainer>
      </section>

      {similarPosts.length > 0 ? (
        <section>
          <MainContainer className="section">
            <div className="container">
              <SectionHeader data={{ title: "Related Posts" }} />

              <div className="grid lg:grid-cols-3 gap-6">
                {similarPosts.slice(0, 3).map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="p-4 border border-border hover:border-primary transition-all duration-300 rounded-2xl bg-lighter corner-squircle"
                  >
                    <ImageFallback
                      src={post.frontmatter.image || ""}
                      alt={post.frontmatter.title || "Blog Image"}
                      width={800}
                      height={600}
                      className="w-full h-52 lg:h-60 object-cover rounded-2xl mb-6 corner-squircle"
                    />
                    <DateCategory
                      category={post.frontmatter.category}
                      date={post.frontmatter.date!}
                    />
                    <h3
                      className="text-h5 font-semibold font-primary leading-tight hover:text-primary transition duration-300"
                      dangerouslySetInnerHTML={{
                        __html: post.frontmatter.title,
                      }}
                    />
                  </Link>
                ))}
              </div>
            </div>
          </MainContainer>
        </section>
      ) : (
        ""
      )}
      <CallToAction data={callToAction} />
    </>
  );
};

export default PostSingle;
