import DynamicIcon from "@/helpers/DynamicIcon";
import Link from "next/link";

const FooterLinks = ({
  title,
  links,
}: {
  title: string;
  links: { name: string; url: string; icon?: string }[];
}) => {
  return (
    <div>
      <h3 className="font-medium text-xl mb-5">{title}</h3>
      <ul>
        {links.map((item, index) => (
          <li key={index}>
            <Link
              href={item.url}
              className="mb-2 text-gray/80 hover:text-primary transition flex items-center gap-2"
            >
              {item.icon && <DynamicIcon icon={item.icon} className="text-lg" />}
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinks;
