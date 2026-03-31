import { IntegrationsType } from "@/app/integrations/page";
import ImageFallback from "@/helpers/ImageFallback";
import Link from "next/link";
import React from "react";

const IntegrationCard = ({ data, index }: { data: IntegrationsType; index: number }) => {
   const delay = `${index * 100}ms`;
  return (
    <Link href={data.link} className="bg-light rounded-2xl p-8 group relative opacity-0 border border-transparent hover:border-primary transition-all duration-300" style={{
        animation: `fadeUp 420ms cubic-bezier(.2,.8,.2,1) forwards`,
        animationDelay: delay,
      }}>
      <div className="size-11 rounded-full flex justify-center items-center bg-dark absolute right-8 top-8 cursor-pointer   transition-all duration-300 opacity-0 group-hover:opacity-100">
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
      <div className="h-14 w-14 bg-lighter rounded-full">
        <ImageFallback
          src={data.logo}
          alt={data.name}
          width={56}
          height={56}
          className="h-14 w-14 p-3 object-contain"
        />
      </div>
      <div className="mt-14">
        <h3 className="text-h4 mb-4">{data.name}</h3>
        <p className="text-lg text-gray/80">{data.content}</p>
      </div>
    </Link>
  );
};

export default IntegrationCard;
