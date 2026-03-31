"use client";
import MainContainer from "@/components/MainContainer";
import SectionHeader from "./SectionHeader";
import { SolutionType } from "@/types";
import { useState } from "react";
import SolutionCard from "@/components/SolutionCard";
import FadeUp from "@/components/FadeUp";

interface PageData {
  notFound?: boolean;
  content?: string;
  frontmatter: {
    enable: boolean;
    title: string;
    badge?: string;
    solution_list: SolutionType[];
  };
}
const Solutions = ({ data }: { data: PageData }) => {
  const [activeTab, setActiveTab] = useState(0);
  const solutions = data.frontmatter.solution_list;
  const categoryTabList = solutions.map((solution) => solution.category);

  return (
    <section>
      <MainContainer className="section">
        <div className="container">
          <SectionHeader data={data.frontmatter} />

          <FadeUp>
            <ul className="grid grid-cols-2 lg:grid-cols-4 bg-lighter p-1 rounded-2xl mb-7 items-center">
              {categoryTabList.map((category, index) => (
                <li
                  key={index}
                  className={`relative text-sm md:text-lg ${index === categoryTabList.length - 1 ? "lg:text-right! text-center" : ""} ${index > 0 ? "text-center" : "lg:text-left text-center"} ${index !== categoryTabList.length - 1 ? "tab-divider" : ""}`}
                >
                  <button
                    onClick={() => setActiveTab(index)}
                    className={`${index === activeTab ? "bg-light  border-border" : "border-transparent"} px-5 md:px-7.5 py-2 md:py-3.5 rounded-lg cursor-pointer border `}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>

            {/* List */}
            <div className="flex flex-col sm:flex-row items-stretch gap-2 sm:gap-4 justify-center xl:h-130">
              {solutions.map((solution, index) => (
                <div
                  key={index}
                  className={`${index === activeTab ? "block sm:block sm:flex-[90%] opacity-100 active" : "hidden sm:block  sm:opacity-100 sm:flex-[3%] "} min-w-0 h-full overflow-hidden bg-lighter rounded-2xl border border-border transition-all duration-700  hover:border-primary `}
                >
                  <SolutionCard data={solution} />
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </MainContainer>
    </section>
  );
};

export default Solutions;
