import { PricingType } from "@/types";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { IoIosStarOutline } from "react-icons/io";

const PricingCard = ({
  plan,
  isHome = true,
}: {
  plan: PricingType;
  isHome?: boolean;
}) => {
  return (
    <div
      className={`p-6 rounded-2xl  border border-border h-full hover:-translate-y-3 transition-transform duration-500 ${plan.highlighted ? "bg-dark" : "bg-lighter"} `}
    >
      <div
        className={`p-6 rounded-xl ${plan.highlighted ? "bg-lighter/10" : "bg-light/50"} mb-4`}
      >
        <h3
          className={`text-h5 flex items-center gap-2.5 mb-2.5 ${plan.highlighted ? "text-text-light" : "text-text-dark"}`}
        >
          <div
            className={`p-2 rounded-sm ${plan.highlighted ? "bg-lighter" : " bg-dark "} inline-block icon-shadow shrink-0`}
          >
            <IoIosStarOutline
              className={`${plan.highlighted ? "text-text-dark" : "text-text-light"} w-6 h-6  `}
            />
          </div>
          {plan.name}
          {plan.highlighted && (
            <span className="py-1 px-3 bg-primary  text-sm rounded-full font-normal">
              Most Popular
            </span>
          )}
        </h3>
        <p
          className={`text-lg ${plan.highlighted ? "text-text-light" : "text-text-dark"}`}
        >
          {plan.content}
        </p>
      </div>
      {isHome ? (
        <h3
          className={`text-h2 mb-4  ${plan.highlighted ? "text-text-light" : "text-text-dark"}`}
          data-price-tag-monthly
        >
          {plan.price?.monthly.prefix}
          {plan.price?.monthly.number}
          <span className="text-base font-medium">
            {plan.price?.monthly.suffix}
          </span>
        </h3>
      ) : (
        <div className="flex items-baseline ">
          <h3
            className={`text-h2 mb-4 price-tag ${plan.highlighted ? "text-text-light" : "text-text-dark"}`}
            data-price-tag-monthly
          >
            {plan.price?.monthly.prefix}
            {plan.price?.monthly.number}
            <span className="text-base font-medium">
              {plan.price?.monthly.suffix}
            </span>
          </h3>
          <h3
            className={`text-h2 mb-4 price-tag ${plan.highlighted ? "text-text-light" : "text-text-dark"}`}
            data-price-tag-yearly
          >
            {plan.price?.yearly.prefix}
            {plan.price?.yearly.number}
            <span className="text-base font-medium">
              {plan.price?.yearly.suffix}
            </span>
          </h3>
        </div>
      )}
      {plan.button?.enable && (
        <Link
          href={plan.button.link}
          className={`btn ${plan.highlighted ? "bg-light" : "btn-outline-primary"} w-full text-center group`}
        >
          {plan.button.label}
          <FaArrowRight className="inline-block w-5 h-5 ml-3 mb-0.5 group-hover:translate-x-2 transition-transform duration-300" />
        </Link>
      )}

      <div className="mt-6">
        <h4
          className={`text-lg mb-4 ${plan.highlighted ? "text-text-light" : "text-text-dark"}`}
        >
          What{"'"}s Included
        </h4>
        <ul className="flex flex-col gap-y-2">
          {plan?.features?.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <span className="text-xl text-primary">✦</span>
              <span
                className={`text-text-dark/90 ${plan.highlighted ? "text-text-light/80" : "text-text-dark/80"}`}
              >
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PricingCard;
