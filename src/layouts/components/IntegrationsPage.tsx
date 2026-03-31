"use client";
import { IntegrationsType } from "@/app/integrations/page";
import PageHeader from "@/partials/PageHeader";
import { PageHeaderType } from "@/types";
import { useMemo, useState } from "react";
import MainContainer from "./MainContainer";
import IntegrationCard from "./IntegrationCard";
import useLoadMore from "@/hooks/useLoadMore";
import CategoryTab from "./CategoryTab";
import FadeUp from "./FadeUp";

const IntegrationsPage = ({
  page_header,
  integration_list,
}: {
  page_header: PageHeaderType;
  integration_list: Array<IntegrationsType>;
}) => {
  const categoryTabList = Array.from(
    new Set(integration_list.map((integration) => integration.category)),
  );

  const [activeTab, setActiveTab] = useState<string>("All");

  // Base items according to active tab — this becomes the source for useLoadMore
  const sourceItems = useMemo(() => {
    return activeTab === "All"
      ? integration_list
      : integration_list.filter(
          (integration) => integration.category === activeTab,
        );
  }, [integration_list, activeTab]);

  const { loadedItems, loadItemsHandler, loadItemsFinished } = useLoadMore(
    sourceItems,
    6,
  );

  // Loaded items are the visible integrations
  const visibleIntegrations = loadedItems;

  const handleTabClick = (tab: string) => {
    if (tab === activeTab) return;

    setTimeout(() => {
      setActiveTab(tab);
    }, 120);
  };
  return (
    <>
      <PageHeader page_header={page_header!}>
       <FadeUp>
         <CategoryTab
          activeTab={activeTab}
          categoryTabList={categoryTabList}
          handleTabClick={handleTabClick}
          classNames="md:w-8/10 mx-auto"
        />
       </FadeUp>
      </PageHeader>

      <section>
        <MainContainer className="section">
          <div className="container">
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 `}
            >
              {visibleIntegrations.map((integration, index) => (
                <IntegrationCard
                  key={integration.name}
                  data={integration}
                  index={index}
                />
              ))}
            </div>

            {/* Load More Button */}
            {loadItemsFinished ? (
              ""
            ) : (
              <button
                className={`btn btn-primary mx-auto mt-12  flex items-center gap-x-2.5 `}
                onClick={loadItemsHandler}
              >
                <div className="size-3 rounded-full bg-light shadow-[0_0_21px_0_#ffffff] animate-glow" />
                Load More
              </button>
            )}
          </div>
        </MainContainer>
      </section>
    </>
  );
};

export default IntegrationsPage;
