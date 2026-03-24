import PredictionCard from "./PredictionCard";

export default function Prediction() {
  return (
    <div className="bg-primary relative flex justify-center md:py-10">
        <div className="realtive flex justify-evenly gap-y-8 flex-wrap w-5/6">
            <PredictionCard
            icon="♥️"
            title="Relationship"
            description="A day to nurture your bond, communicate openly and share feelings."
            />

            <PredictionCard
            icon="📈"
            title="Career"
            description="Focus on your goals and stay determined for steady progress."
            />
            <PredictionCard
            icon="💰"
            title="Wealth"
            description="Evaluate your finances and explore opportunities for growth and stability."
            />
            <PredictionCard
            icon="✨"
            title="Self"
            description="Reflect on your inner self, embrace positivity and seek personal growth."
            />
        </div>
    </div>
)
}