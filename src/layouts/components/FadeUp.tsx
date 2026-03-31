import React from "react";

const FadeUp = ({
  children,
  delay = 100,
}: {
  children: React.ReactNode;
  delay?: number;
}) => {
  return (
    <div data-aos="fade-up-sm" data-aos-delay={delay} className="h-full">
      {children}
    </div>
  );
};

export default FadeUp;
