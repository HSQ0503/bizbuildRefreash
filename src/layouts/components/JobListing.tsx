"use client";
import { CareerType, PageHeaderType } from "@/types";
import MainContainer from "./MainContainer";
import SectionHeader from "@/partials/SectionHeader";
import { useMemo, useState } from "react";
import CategoryTab from "./CategoryTab";
import CareerCard from "./CareerCard";

const JobListing = ({
  job_listing,
  careers,
}: {
  job_listing: PageHeaderType;
  careers: CareerType[];
}) => {
  const categoryTabList = Array.from(
    new Set(careers.map((career) => career.frontmatter.job_info?.department)),
  );

  const [activeTab, setActiveTab] = useState<string>("All");

  // Base items according to active tab — this becomes the source for useLoadMore
  const sourceItems = useMemo(() => {
    return activeTab === "All"
      ? careers
      : careers.filter(
          (career) => career.frontmatter.job_info?.department === activeTab,
        );
  }, [careers, activeTab]);

  const handleTabClick = (tab: string) => {
    if (tab === activeTab) return;
    // small exit animation before swapping content

    setTimeout(() => {
      setActiveTab(tab);
    }, 220); // should match CSS transition duration
  };
  return (
    job_listing.enable && (
      <section id="open-position">
        <MainContainer className="section">
          <div className="container">
            <SectionHeader data={job_listing} />

            <CategoryTab
              activeTab={activeTab}
              categoryTabList={categoryTabList}
              handleTabClick={handleTabClick}
            />

            <div className="grid lg:grid-cols-2 gap-6 mt-14">
              {sourceItems.map((career, index) => (
                <CareerCard key={career.slug} career={career} index={index} />
              ))}
            </div>
          </div>
        </MainContainer>
      </section>
    )
  );
};

export default JobListing;
