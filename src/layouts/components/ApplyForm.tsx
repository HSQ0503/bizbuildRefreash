import { CareerType } from "@/types";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import config from "@/config/config.json";
const ApplyForm = ({ data }: { data: CareerType }) => {
  const base_url = config.site.base_url;
  return (
    <div> 
      <h3 className="text-h4 mb-6">Apply for position</h3>

      <form
        action={config.params.apply_form_action}
        method="POST"
        encType="multipart/form-data"
      >
        <div className="mb-6">
          <label htmlFor="name" className="form-label">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input bg-light/70 border-transparent"
            required
            placeholder="Enter Your Name"
          />
        </div>
        <div className="mb-6">
          <label htmlFor="email" className="form-label">
            Your Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-input bg-light/70 border-transparent"
            required
            placeholder="Enter Your Email"
          />
        </div>
        <div className="mb-6">
          <label htmlFor="phone" className="form-label">
            Your Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="form-input bg-light/70 border-transparent"
            required
            placeholder="Enter Your Phone"
          />
        </div>
        <div className="mb-6">
          <label htmlFor="resume" className="form-label">
            Upload Resume
          </label>
          <input
            type="file"
            id="resume"
            accept=".pdf,.doc,.docx"
            name="resume"
            className="form-input bg-light/70 border-transparent"
            required
          />
        </div>
        <input type="hidden" name="subject" value={data?.frontmatter?.title} />
        <button
          type="submit"
          className="btn btn-primary w-full flex justify-center items-center mb-2 hover:border-dark"
        >
          Apply Now <FaArrowRight className="ml-2" />
        </button>
        <Link
          aria-label="linkedin share button"
          href={`https://x.com/intent/tweet/?text=${data?.frontmatter?.title}&url=${base_url}/${data.slug}`}
          target="_blank"
          rel="noreferrer noopener"
          className="btn btn-outline-primary w-full flex justify-center items-center"
        >
          Share Job
        </Link>
      </form>
    </div>
  );
};

export default ApplyForm;


