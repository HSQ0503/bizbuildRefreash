const Badge = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="badge-glass-shine py-1 px-4 rounded-full bg-lighter text-sm font-medium backdrop-blur-3xl shadow-[0px_1px_0px_0px_#CEB69E] text-gray/80 inline-block ">
      {children}
    </div>
  );
};

export default Badge;
