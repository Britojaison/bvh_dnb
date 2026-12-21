type ProgrammeFactsGridProps = {
  programme: string;
  level: string;
  duration: string;
  entrance: string;
  seats?: string;
  accreditationStatus?: string;
  commencementSession?: string;
  accreditationNote?: string;
};

const placeholder = "inline-block text-sm font-semibold text-[#8E201A] bg-[#f8e9e7] px-1.5 py-0.5 rounded";

export default function ProgrammeFactsGrid({
  programme,
  level,
  duration,
  entrance,
  seats,
  accreditationStatus,
  commencementSession,
  accreditationNote,
}: ProgrammeFactsGridProps) {
  const facts = [
    { label: "Programme", value: programme, type: "approved" },
    { label: "Level", value: level, type: "approved" },
    { label: "Duration", value: duration, type: "approved" },
    { label: "Seats per session", value: seats ?? "[seats — placeholder]", type: seats ? "approved" : "placeholder" },
    { label: "Entrance", value: entrance, type: "approved" },
    {
      label: "NBEMS accreditation status",
      value: accreditationStatus ?? "[accredited since / validity — placeholder]",
      type: accreditationStatus ? "approved" : "placeholder",
      note: accreditationNote,
    },
    {
      label: "Commencement session",
      value: commencementSession ?? "[January / July — confirm]",
      type: commencementSession ? "approved" : "placeholder",
    },
  ];

  return (
    <div className="programme-facts-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-3">
      {facts.map((fact, index) => (
        <div
          key={fact.label}
          className={`min-h-[80px] rounded-xl border-t-[2px] bg-white p-3 ${index < 3 ? "border-t-[#E08538]" : "border-t-[#2D4387]"}`}
        >
          <span className="mb-1 block text-[11px] text-[#666]">{fact.label}</span>
          {fact.type === "placeholder" ? (
            <span className={placeholder}>{fact.value}</span>
          ) : (
            <strong className="text-sm font-semibold leading-snug text-[#2D4387]">{fact.value}</strong>
          )}
          {fact.note && <span className="mt-0.5 block text-xs font-semibold text-[#2D4387]">{fact.note}</span>}
        </div>
      ))}
    </div>
  );
}
