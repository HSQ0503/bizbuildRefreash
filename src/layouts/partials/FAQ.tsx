"use client";
import Accordion from "@/components/Accordion";
import Button from "@/components/Button";
import FadeUp from "@/components/FadeUp";
import MainContainer from "@/components/MainContainer";
import { markdownify } from "@/lib/utils/textConverter";
import { Button as ButtonType, FAQType } from "@/types";
import { useState } from "react";

interface PageData {
  notFound?: boolean;
  content?: string;
  frontmatter: {
    enable: boolean;
    title: string;
    subtitle?: string;
    badge?: string;
    button: ButtonType;
    faq_list: Array<FAQType>;
  };
}
const FAQ = ({ data }: { data: PageData }) => {
  const { enable, badge, title, subtitle, button, faq_list } = data.frontmatter;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    enable && (
      <section>
        <MainContainer className="section">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-y-12">
              <div className="text-center lg:text-left">
                <div className="xl:w-4/6">
                  <FadeUp>
                    {badge && (
                      <span className="text-primary font-medium mb-2 block">
                        {badge}
                      </span>
                    )}
                  </FadeUp>
                  <FadeUp delay={100}>
                    <h2
                      className="has-em text-h1"
                      dangerouslySetInnerHTML={markdownify(title)}
                    />
                  </FadeUp>
                  <FadeUp delay={200}>
                    {subtitle && (
                      <p className="text-lg font-medium mt-4">{subtitle}</p>
                    )}
                  </FadeUp>
                  <FadeUp delay={300}>
                    {button.enable && (
                      <Button
                        href={button.link}
                        classNames="btn btn-primary inline-flex mt-12"
                      >
                        {button.label}
                      </Button>
                    )}
                  </FadeUp>
                </div>
              </div>

              <div className="bg-light rounded-2xl p-6 flex flex-col gap-y-2">
                {faq_list.map((faq: FAQType, index: number) => (
                  <FadeUp delay={index * 100} key={index}>
                    <Accordion
                      question={faq.question}
                      answer={faq.answer}
                      isOpen={openIndex === index}
                      onToggle={() => handleToggle(index)}
                    />
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </MainContainer>
      </section>
    )
  );
};

export default FAQ;
