import ImageFallback from "@/helpers/ImageFallback";


const IntegrationsTools = ({
  rotating_icons,
}: {
  rotating_icons: { name: string; icon: string }[];
}) => {
  return (
    <div className=" mb-30">
      <div className="h-80 lg:h-110 overflow-hidden relative">
        <div className="py-40 lg:py-72 relative isolate overflow-hidden group">
          {/* BG CIRCLES */}
          <div className="nested-circles group-hover:scale-90">
            <div className="nested-circle inf-rotate">
              {rotating_icons.slice(0, 4).map((image, index) => (
                <div className="nested-circle-icon" key={index}>
                  <ImageFallback
                    width={120}
                    height={120}
                    src={image.icon}
                    alt={image.name}
                    className="text-text-dark rounded-full w-12 lg:w-16 aspect-square"
                  />
                </div>
              ))}
            </div>
            <div className="nested-circle inf-rotate">
              {rotating_icons.slice(4, 8).map((image, index) => (
                <div className="nested-circle-icon" key={index}>
                  <ImageFallback
                    width={70}
                    height={70}
                    src={image.icon}
                    alt={image.name}
                    className="text-text-dark rounded-full w-8 lg:w-12 aspect-square"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className=" text-center bg-lighter size-40 sm:size-54 rounded-full flex items-center justify-center shadow-xl absolute left-1/2 -translate-x-1/2 bottom-40 sm:bottom-30 z-2">
        <ImageFallback
          width={150}
          height={150}
          src="/images/logo.png"
          alt="tools icon"
          className="w-20 sm:w-40"
        />
      </div>

      {/* shadow */}
      <div
        className="h-30 w-full bg-linear-to-b from-[rgba(250,249,248,0)] to-body absolute bottom-45 xl:bottom-50  left-0 z-1"
      />
    </div>
  );
};

export default IntegrationsTools;
