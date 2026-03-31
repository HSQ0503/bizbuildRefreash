"use client";

import MainContainer from "@/components/MainContainer";
import ImageFallback from "@/helpers/ImageFallback";
import { markdownify } from "@/lib/utils/textConverter";
import { Testimonial } from "@/types";
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import SectionHeader from "./SectionHeader";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import FadeUp from "@/components/FadeUp";

interface PageData {
  notFound?: boolean;
  content?: string;
  frontmatter: {
    enable: boolean;
    title: string;
    badge?: string;
    testimonials: Array<Testimonial>;
  };
}

const Testimonials = ({ data }: { data: PageData }) => {
  return (
    <>
      {data.frontmatter.enable && (
        <section>
          <MainContainer className="section">
            <div className="container">
              <SectionHeader data={data.frontmatter} />
              <div className="testimonial-slider">
                <Swiper
                  modules={[Autoplay, Navigation]}
                  navigation={{
                    nextEl: ".testimonial-button-next",
                    prevEl: ".testimonial-button-prev",
                  }}
                  slidesPerView={1}
                  loop={true}
                  autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }}
                  
                  speed={1500}
                  spaceBetween={24}
                  breakpoints={{
                    900: {
                      slidesPerView: 2,
                    },
                    1200: {
                      slidesPerView: 3,
                    },
                  }}
                >
                  {data.frontmatter.testimonials.map(
                    (item: Testimonial, index: number) => (
                      <SwiperSlide key={index}>
                        <FadeUp delay={index * 100}>
                          <div className="rounded-2xl border border-zinc/80 bg-lighter px-6 py-10 hover:border-primary transition-all duration-300">
                            <div className="flex gap-1.5 items-center">
                              {item.rating &&
                                Array(item.rating)
                                  .fill(null)
                                  .map((_, i) => (
                                    <svg
                                      key={i}
                                      width="19"
                                      height="18"
                                      viewBox="0 0 19 18"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M8.77201 1.07875C8.80853 1.00497 8.86494 0.942863 8.93489 0.89944C9.00483 0.856018 9.08552 0.833008 9.16784 0.833008C9.25017 0.833008 9.33085 0.856018 9.4008 0.89944C9.47074 0.942863 9.52715 1.00497 9.56367 1.07875L11.4887 4.97792C11.6155 5.23456 11.8027 5.45659 12.0342 5.62496C12.2657 5.79333 12.5346 5.90301 12.8178 5.94459L17.1228 6.57459C17.2044 6.5864 17.281 6.62081 17.3441 6.67392C17.4071 6.72702 17.454 6.79671 17.4795 6.87509C17.505 6.95347 17.5081 7.03742 17.4883 7.11745C17.4686 7.19747 17.4269 7.27038 17.3678 7.32792L14.2545 10.3596C14.0492 10.5597 13.8956 10.8067 13.8069 11.0793C13.7182 11.3519 13.6971 11.642 13.7453 11.9246L14.4803 16.2079C14.4947 16.2895 14.4859 16.3734 14.4549 16.4502C14.4239 16.5269 14.372 16.5934 14.305 16.6421C14.238 16.6907 14.1587 16.7196 14.0761 16.7253C13.9935 16.7311 13.9109 16.7135 13.8378 16.6746L9.98951 14.6513C9.73594 14.5181 9.45382 14.4485 9.16743 14.4485C8.88103 14.4485 8.59891 14.5181 8.34534 14.6513L4.49784 16.6746C4.42478 16.7133 4.34234 16.7307 4.25988 16.7248C4.17743 16.7189 4.09827 16.6901 4.03142 16.6414C3.96457 16.5928 3.9127 16.5264 3.88172 16.4498C3.85074 16.3731 3.84189 16.2893 3.85617 16.2079L4.59034 11.9254C4.63884 11.6427 4.61783 11.3524 4.52912 11.0796C4.44042 10.8068 4.28668 10.5597 4.08117 10.3596L0.967841 7.32875C0.908336 7.27128 0.866169 7.19825 0.846143 7.11798C0.826117 7.03771 0.829038 6.95343 0.854573 6.87474C0.880108 6.79606 0.92723 6.72612 0.990572 6.6729C1.05391 6.61969 1.13093 6.58533 1.21284 6.57375L5.51701 5.94459C5.80055 5.90334 6.06983 5.7938 6.30166 5.62541C6.53349 5.45702 6.72093 5.23481 6.84784 4.97792L8.77201 1.07875Z"
                                        fill="#FBBD23"
                                        stroke="#FBBD23"
                                        strokeWidth="1.66667"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  ))}
                            </div>
                            <blockquote
                              className="mt-6 text-2xl font-medium"
                              dangerouslySetInnerHTML={markdownify(
                                item.content,
                              )}
                            />
                            <div className="mt-12 flex items-center justify-between gap-1">
                              <div>
                                <h3
                                  dangerouslySetInnerHTML={markdownify(
                                    item.name,
                                  )}
                                  className="text-xl font-primary font-semibold mb-1"
                                />
                                <p
                                  dangerouslySetInnerHTML={markdownify(
                                    item.designation,
                                  )}
                                  className="text-text-dark/70"
                                />
                              </div>
                              <ImageFallback
                                height={92}
                                width={92}
                                className="rounded-lg shrink-0 object-cover "
                                src={item.avatar}
                                alt={item.name}
                              />
                            </div>
                          </div>
                        </FadeUp>
                      </SwiperSlide>
                    ),
                  )}
                </Swiper>

                <div className="flex justify-center items-center gap-5 mt-10">
                  <button className="testimonial-button-prev rounded-full size-13 border border-dark flex justify-center items-center cursor-pointer hover:bg-dark transition duration-100 hover:text-text-light">
                    <span className="sr-only">Previous</span>
                    <IoIosArrowBack className="size-7" />
                  </button>
                  <button className="testimonial-button-next rounded-full size-13 border border-dark flex justify-center items-center cursor-pointer hover:bg-dark transition duration-100 hover:text-text-light">
                    <span className="sr-only">Next</span>
                    <IoIosArrowForward className="size-7" />
                  </button>
                </div>
              </div>
            </div>
          </MainContainer>
        </section>
      )}
    </>
  );
};

export default Testimonials;
