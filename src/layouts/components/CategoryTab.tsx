import React from "react";

const CategoryTab = ({
  activeTab,
  categoryTabList,
  handleTabClick,
  classNames,
}: {
  activeTab: string;
  categoryTabList: string[];
  handleTabClick: (tab: string) => void;
  classNames?: string;
}) => {
  return (
    <ul className={`flex justify-center  items-center gap-2 flex-wrap  ${classNames}`}>
      <li
        className={`inline-block py-2 px-6 rounded-full cursor-pointer transition-colors duration-300 ${activeTab === "All" ? " border border-dark bg-dark text-text-light" : " border border-border bg-light"}`}
        onClick={() => handleTabClick("All")}
      >
        All
      </li>
      {categoryTabList.map((category) => (
        <li
          key={category}
          className={`inline-block py-2 px-6 rounded-full cursor-pointer transition-colors duration-300 select-none ${activeTab === category ? " border border-dark bg-dark text-text-light" : " border border-border bg-light"}`}
          onClick={() => handleTabClick(category)}
        >
          {category}
        </li>
      ))}
    </ul>
  );
};

export default CategoryTab;
