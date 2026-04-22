export default function SectionHeader({
  title,
  count,
  icon,
  variant = "default",
}) {
  const isDanger = variant === "danger";

  return (
    <div className="flex items-center justify-between">

      {/* LEFT */}
      <div className="flex items-center gap-2">
        <div className={isDanger ? "text-red-600" : "text-gray-600"}>
          {icon}
        </div>

        <h3 className={`font-semibold ${isDanger ? "text-red-700" : "text-gray-800"}`}>
          {title}
        </h3>
      </div>

      {/* RIGHT BADGE */}
      <span
        className={`inline-flex items-center justify-center min-w-[24px] h-[24px] px-2 rounded-full text-[11px] font-semibold border
        ${
          isDanger
            ? "bg-red-100 text-red-600 border-red-200"
            : "bg-gray-100 text-gray-700 border-gray-200"
        }`}
      >
        {count}
      </span>

    </div>
  );
}