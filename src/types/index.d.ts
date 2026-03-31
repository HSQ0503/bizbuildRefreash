export type RegularPage = {
  frontmatter: {
    title: string;
    image?: string;
    description?: string;
    meta_title?: string;
    layout?: string;
    draft?: boolean;
    page_header?: PageHeaderType;
  };
  content: string;
  slug?: string;
};

export type Post = {
  frontmatter: {
    title: string;
    meta_title?: string;
    description?: string;
    image?: string;
    category: string;
    author: string;
    date?: string;
    featured?: boolean;
    draft?: boolean;
  };
  slug?: string;
  content?: string;
};

export interface CommonSection extends PageHeaderType {
  features: Feature[];
}

export type Feature = {
  icon?: string;
  image?: string;
  content: string;
  title: string;
  bullet_list?: {
    title: string;
    icon?: string;
  }[];
};

export type TrustedClientType = {
  enable: boolean;
  title: string;
  client_list: {
    name: string;
    logo: string;
    link?: string;
  }[];
};
export type PricingType = {
  name: string;
  content?: string;
  highlighted?: boolean;
  price?: {
    monthly: {
      number: number;
      prefix?: string;
      suffix?: string;
    };
    yearly: {
      number: number;
      prefix?: string;
      suffix?: string;
    };
  };
  features?: string[];
  button?: Button;
};
export type Testimonial = {
  name: string;
  designation: string;
  avatar: string;
  content: string;
  rating?: number;
};

export type FAQType = {
  question: string;
  answer: string;
};

export type Call_to_action = {
  enable?: boolean;
  title: string;
  description: string;
  badge?: string;
  image: string;
  button_outline: Button;
  button_secondary: Button;
};

export type Button = {
  enable: boolean;
  label: string;
  link: string;
  icon?: string;
};

export type PageHeaderType = {
  enable?: boolean;
  title: string;
  subtitle?: string;
  badge?: string;
  button_primary?: Button;
  button_secondary?: Button;
};

export type SolutionType = {
  title: string;
  content?: string;
  icon: string;
  image?: string;
  category?: string;
};

export type CaseStudyType = {
  frontmatter: {
    title: string;
    meta_title?: string;
    description?: string;
    image?: string;
    date?: string;
    draft?: boolean;
    company_info?: {
      logo?: string;
      name?: string;
      industry?: string;
      company_size?: string;
      timeline?: string;
      used?: string;
    };
  };
  slug?: string;
  content?: string;
};
export type CareerType = {
  frontmatter: {
    title: string;
    meta_title?: string;
    description?: string;
    image?: string;
    date?: string;
    draft?: boolean;
    job_info: {
      employ_type?: string;
      experience?: string;
      salary_range?: string;
      location?: string;
      department: string;
      deadline?: string;
    };
  };
  slug?: string;
  content?: string;
};
