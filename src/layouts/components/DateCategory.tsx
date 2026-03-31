import dateFormat from "@/lib/utils/dateFormat";
import React from "react";

const DateCategory = ({ category, date }: { category: string; date: string }) => {
  return (
    <div className="flex items-center gap-4 mb-4 flex-wrap">
      <span className="text-sm px-4 py-1.25 rounded-full border border-primary text-primary">
        {category}
      </span>
      <span>{dateFormat(date)}</span>
    </div>
  );
};

export default DateCategory;
