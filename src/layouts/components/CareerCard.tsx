import { plainify } from "@/lib/utils/textConverter";
import { CareerType } from "@/types";
import { FaCalendar, FaClock, FaMapLocation, FaSackDollar } from "react-icons/fa6";
import Button from "./Button";
import dateFormat from "@/lib/utils/dateFormat";

const CareerCard = ({ career , index}: { career: CareerType, index: number }) => {
      const delay = `${index * 60}ms`;
  const { job_info, title } = career.frontmatter;
  return (
    <div className="rounded-2xl border border-border p-8 bg-light opacity-0 -translate-y-3" style={{
        animation: `fadeUp 420ms cubic-bezier(.2,.8,.2,1) forwards`,
        animationDelay: delay,
      }}>
      <ul className="flex gap-2 flex-wrap mb-4">
        <li className="px-3 py-2 bg-lighter  rounded-full flex items-center gap-2">
          <FaClock />
          <span className="text-text-dark/70">{job_info?.employ_type}</span>
        </li>
        <li className="px-3 py-2 bg-lighter  rounded-full flex items-center gap-2">
          <FaSackDollar />
          <span className="text-text-dark/70">{job_info?.salary_range}</span>
        </li>
        <li className="px-3 py-2 bg-lighter  rounded-full flex items-center gap-2">
          <FaMapLocation />
          <span className="text-text-dark/70">{job_info?.location}</span>
        </li>
      </ul>

      <h3 className="text-h4 mb-4 ">{title}</h3>
      <p className="line-clamp-2 text-text-dark/70 mb-10">
        {plainify(career.content!)}
      </p>

      <div className="flex justify-between items-center">
        <Button
          classNames="btn btn-outline-primary"
          variant="outline-primary"
          href={"/careers/" + career.slug}
        >
          Apply Now
        </Button>

        <span className="flex items-center gap-2">
            <FaCalendar/>
            {dateFormat(career.frontmatter.job_info.deadline!)}
        </span>
      </div>
    </div>
  );
};

export default CareerCard;
