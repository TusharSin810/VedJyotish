export default function PredictionCard({ icon, title, description}:{
    icon: String,
    title: String,
    description: String,
}) {
  return (
    <div
      className="
        cursor-pointer
        group
        w-full max-w-96
        rounded-2xl
        px-6 py-7

        border border-accent
        bg-transparent backdrop-blur-md

        shadow-[0_6px_25px_rgba(180,83,9,0.15)]

        transition-all duration-300 ease-out

        hover:shadow-[0_10px_35px_rgba(180,83,9,0.25)]
        hover:-translate-y-1
        hover:border-[rgba(180,83,9,0.6)]
      "
    >
      <div className="flex justify-center mb-4 text-amber-700 text-2xl">
        {icon}
      </div>

      <h3
        className="
          text-center
          text-lg font-semibold
          text-amber-900
          mb-2
          tracking-wide
        "
        style={{ fontFamily: "Georgia, serif" }}
      >
        {title}
      </h3>

      <p className="text-center text-sm text-amber-800/80 leading-relaxed">
        {description}
      </p>
    </div>
  );
}