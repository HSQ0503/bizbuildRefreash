"use client";

import FadeUp from "@/components/FadeUp";
import FooterLinks from "@/components/FooterLinks";
import Logo from "@/components/Logo";
import config from "@/config/config.json";
import menu from "@/config/menu.json";
import social from "@/config/social.json";
import { markdownify } from "@/lib/utils/textConverter";
import { FaArrowRight } from "react-icons/fa6";

const Footer = () => {
  const { copyright, footer_text, mail } = config.params;

  return (
    <footer>
      <div className="section pb-0 border-x  border-border sm:w-[90%] mx-auto">
        <div className="container">
          <FadeUp>
            <div className="bg-light p-10 sm:p-12 xl:p-20 pb-0! rounded-t-2xl">
              {/* top footer */}
              <div className="grid lg:grid-cols-12 pb-12 xl:pb-20 gap-y-12">
                <div className="lg:col-span-4 pr-20">
                  <Logo />
                  {footer_text && (
                    <p className="mt-8 text-xl font-medium text-text-dark">
                      {footer_text}
                    </p>
                  )}
                  {mail && (
                    <a
                      href={`mailto:${mail}`}
                      className="mt-7 inline-flex bg-lighter py-4 px-8 text-lg rounded-full items-center gap-2 hover:text-primary transition group"
                    >
                      {mail}
                      <FaArrowRight className="group-hover:translate-x-2 transition-all duration-500" />
                    </a>
                  )}
                </div>
                <div className="lg:col-span-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-6">
                    <FooterLinks title="Quick Links" links={menu.quick_links} />
                    <FooterLinks title="Company" links={menu.company} />
                    <FooterLinks title="Legal" links={menu.legal} />
                    <FooterLinks title="Follow us" links={social.main} />
                  </div>
                </div>
              </div>

              <div className="pt-px  bg-zinc/80" />
              {/* Bottom footer */}
              <div className="py-6">
                {copyright && (
                  <p
                    className="text-center text-text-dark prose-a:text-primary prose-a:border-b"
                    dangerouslySetInnerHTML={markdownify(copyright)}
                  />
                )}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
