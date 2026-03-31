import ImageFallback from "@/helpers/ImageFallback";
import { Post } from "@/types";
import DateCategory from "./DateCategory";
import { markdownify, plainify } from "@/lib/utils/textConverter";
import Link from "next/link";
const BlogCard = ({ data }: { data: Post }) => {
  return (
    <div className="border border-border rounded-2xl bg-light grid lg:grid-cols-2 items-center ">
      <ImageFallback
        src={data.frontmatter.image}
        alt={data.frontmatter.title}
        width={700}
        height={500}
        className="w-full h-95 object-cover rounded-t-2xl lg:rounded-t-none lg:rounded-l-2xl"
      />
      <Link
        href={"/blog/" + data.slug}
        className="p-8 sm:p-12 relative h-full flex  flex-col justify-center group"
      >
        <div className="size-11 rounded-full flex justify-center items-center bg-dark absolute right-8 top-8 cursor-pointer group-hover:rotate-45 transition-all duration-300">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.874965 15.0172L15.0171 0.875041M15.0171 0.875041L14.0807 1.54655C11.7371 3.22724 8.52127 2.96414 6.482 0.924864M15.0171 0.875041L14.4553 1.60734C12.6442 3.96835 12.8632 7.30602 14.9673 9.41015"
              stroke="white"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <DateCategory
          date={data.frontmatter.date!}
          category={data.frontmatter.category}
        />
        <h3
          className="mb-4 group-hover:text-primary transition-all duration-300 has-em"
          dangerouslySetInnerHTML={markdownify(data.frontmatter.title)}
        />
        <p className="text-lg line-clamp-3">{plainify(data.content!)}</p>
      </Link>
    </div>
  );
};

export default BlogCard;
