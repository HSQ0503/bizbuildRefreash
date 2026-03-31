import Link from "next/link";

const Button = ({
  href,
  children,
  classNames,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  classNames?: string;
  variant?: "primary" | "secondary" | "outline-secondary" | "outline-primary";
}) => {
  const variantStyles = {
    primary: {
      dot: "bg-lighter",
      secondDot: "bg-dark",
      text: "group-hover:text-text-dark",
    },
    secondary: {
      dot: "bg-dark",
      secondDot: "bg-lighter",
      text: "group-hover:text-text-light",
    },
    "outline-primary": {
      dot: "bg-dark",
      secondDot: "bg-lighter",
      text: "group-hover:text-text-light",
    },
    "outline-secondary": {
      dot: "bg-lighter",
      secondDot: "bg-dark",
      text: "group-hover:text-text-dark",
    },
  };

  const { dot, secondDot, text } = variantStyles[variant];

  return (
    <Link
      href={href}
      className={`${classNames} group relative inline-flex items-center overflow-hidden pl-12 gap-x-2.5`}
      target={href.startsWith("http") ? "_blank" : "_self"}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      <div
        className={`animate-glow z-1 absolute left-6 top-1/2 size-3 -translate-y-1/2 rounded-full transition-all duration-500 ease-in-out group-hover:-left-1 group-hover:size-80 ${dot}`}
      />
      {/* Second dot */}
      <div
        className={`animate-glow absolute left-6 top-1/2 size-3 -translate-y-1/2 rounded-full group-hover:z-2 ${secondDot}`}
      />

      <span className={`relative z-10 transition-all duration-500 ${text}`}>
        {children}
      </span>
    </Link>
  );
};

export default Button;
