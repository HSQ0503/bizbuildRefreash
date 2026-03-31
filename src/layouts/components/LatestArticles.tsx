"use client";
import { Post } from "@/types";
import MainContainer from "./MainContainer";
import { markdownify } from "@/lib/utils/textConverter";
import { useState, useMemo } from "react";
import BlogCard from "./BlogCard";
import useLoadMore from "@/hooks/useLoadMore";
import config from "@/config/config.json";
import CategoryTab from "./CategoryTab";
const { pagination } = config.settings;
const LatestArticles = ({ posts }: { posts: Post[] }) => {
  const categoryTabList = Array.from(
    new Set(posts.map((post) => post.frontmatter.category)),
  );

  const [activeTab, setActiveTab] = useState<string>("All");
  const [isChanging, setIsChanging] = useState(false);

  // Base items according to active tab — this becomes the source for useLoadMore
  const sourceItems = useMemo(() => {
    return activeTab === "All"
      ? posts
      : posts.filter((post) => post.frontmatter.category === activeTab);
  }, [posts, activeTab]);

  const { loadedItems, loadItemsHandler, loadItemsFinished } = useLoadMore(
    sourceItems,
    pagination,
  );

  // Loaded items are the visible posts
  const visiblePosts = loadedItems;

  const handleTabClick = (tab: string) => {
    if (tab === activeTab) return;
    // small exit animation before swapping content
    setIsChanging(true);
    setTimeout(() => {
      setActiveTab(tab);
      setIsChanging(false);
    }, 220); // should match CSS transition duration
  };

  return (
    <section>
      <MainContainer className="section">
        <div className="container">
          {/* TAB */}
          <div className="flex justify-center lg:justify-between items-center flex-wrap gap-y-6">
            <h2
              className="has-em"
              dangerouslySetInnerHTML={markdownify("Latest _Articles_")}
            />

           <CategoryTab
              activeTab={activeTab}
              categoryTabList={categoryTabList}
              handleTabClick={handleTabClick}
            />
          </div>

          {/* LIST */}
          <div
            className={`flex flex-col gap-y-8 mt-14 transition-all duration-500 ${isChanging ? "opacity-0 -translate-y-3 pointer-events-none" : "opacity-100 translate-y-0"}`}
          >
            {visiblePosts.map((post) => (
              <BlogCard key={post.slug} data={post}  />
            ))}
          </div>

          {/* Load More Button */}
          {!loadItemsFinished && (
            <button
              className="btn btn-primary mx-auto mt-12  flex items-center gap-x-2.5"
              onClick={loadItemsHandler}
            >
              <div className="size-3 rounded-full bg-light shadow-[0_0_21px_0_#ffffff] animate-glow" />
              Load More
            </button>
          )}
        </div>
      </MainContainer>
    </section>
  );
};

export default LatestArticles;
