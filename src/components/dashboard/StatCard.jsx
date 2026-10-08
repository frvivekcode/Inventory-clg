export default function StatCard({
  title,
  value,
  subtitle = "Catalog Inventory",
  watermark = "STOCK",
  icon: Icon,
  theme = "dark",
  buttonText = "",
  onAction,
}) {
  const themeStyles = {
    dark: {
      cardBg: "bg-[green] text-white",
      pillBg: "bg-white text-black hover:bg-gray-100",
      iconBg: "bg-white/10 text-white",
      watermarkColor: "text-white/5",
    },
    yellow: {
      cardBg: "bg-[#FEC72E] text-white",
      pillBg: "bg-black text-white hover:bg-zinc-800",
      iconBg: "bg-black/10 text-black",
      watermarkColor: "text-black/10",
    },
    red: {
      cardBg: "bg-[#F42C37] text-white",
      pillBg: "bg-white text-[#F42C37] hover:bg-gray-100",
      iconBg: "bg-white/15 text-white",
      watermarkColor: "text-white/10",
    },
    blue: {
      cardBg: "bg-[#1877F2] text-white",
      pillBg: "bg-white text-[#1877F2] hover:bg-gray-100",
      iconBg: "bg-white/15 text-white",
      watermarkColor: "text-white/10",
    },
  };

  const style = themeStyles[theme] || themeStyles.dark;

  return (
    <div
      className={`
        relative
        min-h-[190px]
        overflow-hidden
        rounded-3xl
        p-6
        shadow-md
        transition-all
        duration-200
        hover:-translate-y-1
        ${style.cardBg}
      `}
    >
      {/* Background Watermark */}
      {watermark && (
        <span
          className={`
            pointer-events-none
            absolute
            bottom-0
            right-4
            select-none
            text-6xl
            font-black
            uppercase
            tracking-tight
            ${style.watermarkColor}
          `}
        >
          {watermark}
        </span>
      )}

      {/* Icon */}
      {Icon && (
        <div
          className={`
            absolute
            right-5
            top-5
            z-20
            rounded-2xl
            p-2.5
            backdrop-blur-sm
            ${style.iconBg}
          `}
        >
          <Icon className="h-6 w-6" />
        </div>
      )}

      {/* CENTER CONTENT */}
      <div className="relative z-10 flex h-full min-h-[138px] flex-col items-center justify-center text-center">
        
        {/* Subtitle */}
        <span className="text-xs font-semibold uppercase tracking-wider opacity-75">
          {subtitle}
        </span>

        {/* Title */}
        <h3 className="mt-1 text-base font-bold">
          {title}
        </h3>

        {/* Value */}
        <p className="mt-4 text-3xl font-black tracking-tight">
          {value}
        </p>

        {/* Button */}
        {buttonText && (
          <button
            type="button"
            onClick={onAction}
            className={`
              mt-4
              rounded-full
              px-4
              py-1.5
              text-xs
              font-bold
              shadow-sm
              transition-all
              active:scale-95
              ${style.pillBg}
            `}
          >
            {buttonText}
          </button>
        )}
      </div>
    </div>
  );
}