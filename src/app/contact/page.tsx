import FadeUp from "@/components/FadeUp";
import config from "@/config/config.json";
import DynamicIcon from "@/helpers/DynamicIcon";
import { getListPage } from "@/lib/contentParser";
import FAQ from "@/partials/FAQ";
import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import { RegularPage } from "@/types";

interface ContactPageData extends RegularPage {
  frontmatter: RegularPage["frontmatter"] & {
    contact_info: {
      title: string;
      subtitle: string;
      contact_list: {
        label: string;
        value: string;
        icon: string;
        link: string;
      }[];
    };
  };
}

const Contact = async () => {
  const data: ContactPageData = getListPage("contact/_index.md");
  const { frontmatter } = data;
  const { title, description, meta_title, image, page_header, contact_info } =
    frontmatter;
  const { contact_form_action } = config.params;

  const faqs = getListPage("sections/faq.md");

  return (
    <>
      <SeoMeta
        title={title}
        meta_title={meta_title}
        description={description}
        image={image}
      />
      <PageHeader page_header={page_header!}>
        {/* Contact form */}
        {contact_info && (
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5">
              <FadeUp>
                <div className="p-6 sm:p-10 sm:py-12 rounded-2xl bg-body flex flex-col justify-between gap-y-30 h-full">
                  <div>
                    <h2 className="text-h3 mb-4">{contact_info.title}</h2>
                    <p className="text-lg font-medium text-text-dark/80">
                      {contact_info.subtitle}
                    </p>
                  </div>
                  <ul>
                    {contact_info.contact_list.map((item, index) => (
                      <li key={index} className="mb-6">
                        <span className="flex items-center gap-2 text-lg font-medium mb-1">
                          <DynamicIcon icon={item.icon} />
                          {item.label}
                        </span>
                        <a href={item.link} className="text-gray/80">
                          {item.value}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            </div>

            <div className="lg:col-span-7">
              <FadeUp delay={100}>
                <div className="p-6 sm:p-10 sm:py-12 rounded-2xl bg-body h-full">
                  <form action={contact_form_action} method="POST">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="form-label">
                          Name
                        </label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Enter Your Name"
                          name="name"
                          id="name"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="form-label">
                          Email
                        </label>
                        <input
                          type="email"
                          className="form-input"
                          placeholder="Enter Your Email"
                          name="email"
                          id="email"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="form-label">
                          Phone
                        </label>
                        <input
                          type="tel"
                          className="form-input"
                          placeholder="Enter Your Phone Number"
                          name="phone"
                          id="phone"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="subject" className="form-label">
                          Subject
                        </label>
                        <input
                          type="tel"
                          className="form-input"
                          placeholder="Enter Your Subject"
                          name="subject"
                          id="subject"
                          required
                        />
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="message" className="form-label">
                          Message
                        </label>

                        <textarea
                          name="message"
                          id="message"
                          className="form-input"
                          placeholder="Enter Your Message"
                          required
                          rows={5}
                        ></textarea>
                      </div>
                      <div className="mt-6 col-span-2">
                        <label
                          htmlFor="is_accept"
                          className="flex gap-2 sm:w-4/6 text-gray/80"
                        >
                          <input
                            type="checkbox"
                            name="is_accept"
                            id="is_accept"
                            className="mt-2 accent-black"
                            required
                          />
                          This site is protected by reCAPTCHA and the Google
                          Privacy Policy and Terms of Service apply.
                        </label>
                      </div>
                      <button className="btn btn-primary w-full mt-2 col-span-2 flex justify-center items-center gap-2.5 hover:border-dark group">
                        <div className="size-3 rounded-full bg-light group-hover:bg-dark animate-glow" />
                        Send Message
                      </button>
                    </div>
                  </form>
                </div>
              </FadeUp>
            </div>
          </div>
        )}
      </PageHeader>

      <FAQ data={faqs} />
    </>
  );
};

export default Contact;
