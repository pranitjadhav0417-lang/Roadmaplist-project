const items = [
  "92% Success Stories",
  "350+ Skill Quest",
  "50000+ Learners",
  "Role-ready roadmaps",
  "Earn edcoins as you learn",
];

export default function TopTicker() {
  const line = items.join("  ◆  ");
  return (
    <div className="bg-[#1f2937] py-2 text-[13px] text-white/95">
      <div className="overflow-hidden">
        <div className="dash-marquee-track gap-16 px-4">
          <span className="whitespace-nowrap">{line}</span>
          <span className="whitespace-nowrap" aria-hidden>
            {line}
          </span>
        </div>
      </div>
    </div>
  );
}
