import { Activity, Baby, Brain, Building2, Eye, FlaskConical, HeartPulse, Microscope, ScanLine, Stethoscope, Syringe, Users, Waves, type LucideIcon } from "lucide-react";

type ScopeItem = { label: string; icon?: LucideIcon };
type ExtraPanel = {
  title: string;
  notice?: string;
  cards: ScopeItem[];
  closing?: string;
};

type SpecialtyScopeSectionProps = {
  title: string;
  code: string;
  description: string;
  centerTitle: string;
  centerCaption: string;
  items: ScopeItem[];
  layout?: "wheel" | "map";
  panel?: ExtraPanel;
};

const wheelColors = ["#e9edf5", "#f7f0e8"];
const defaultIcons: LucideIcon[] = [Stethoscope, HeartPulse, Waves, Brain, Microscope, FlaskConical, ScanLine, Baby, Eye, Syringe, Building2, Users];

function polar(radius: number, angle: number) {
  const radians = (angle * Math.PI) / 180;
  return { x: 180 + radius * Math.cos(radians), y: 180 + radius * Math.sin(radians) };
}

function wedgePath(start: number, end: number) {
  const outerStart = polar(162, start);
  const outerEnd = polar(162, end);
  const innerEnd = polar(69, end);
  const innerStart = polar(69, start);
  const largeArc = end - start > 180 ? 1 : 0;
  return `M ${outerStart.x} ${outerStart.y} A 162 162 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y} L ${innerEnd.x} ${innerEnd.y} A 69 69 0 ${largeArc} 0 ${innerStart.x} ${innerStart.y} Z`;
}

function ScopeWheel({ title, centerTitle, centerCaption, items }: Pick<SpecialtyScopeSectionProps, "title" | "centerTitle" | "centerCaption" | "items">) {
  const slice = 360 / items.length;
  return (
    <div className="mx-auto w-full max-w-[470px]">
      <svg viewBox="0 0 360 360" role="img" aria-label={`${title} scope wheel`} className="h-auto w-full">
        <circle cx="180" cy="180" r="168" fill="white" stroke="#dfe3ec" strokeWidth="1" />
        {items.map((item, index) => {
          const start = -90 + index * slice + 1.5;
          const end = -90 + (index + 1) * slice - 1.5;
          const mid = (start + end) / 2;
          const point = polar(116, mid);
          const Icon = item.icon ?? defaultIcons[index % defaultIcons.length] ?? Activity;
          const lines = item.label.split("|");
          const labelStart = point.y + 18 - ((lines.length - 1) * 5);
          return (
            <g key={item.label}>
              <path d={wedgePath(start, end)} fill={wheelColors[index % 2]} stroke="white" strokeWidth="2" />
              <circle cx={point.x} cy={point.y - 11} r="15" fill="white" stroke="#e8792e" strokeWidth="1" />
              <Icon x={point.x - 7} y={point.y - 18} width={14} height={14} className="text-[#2D4387]" aria-hidden="true" />
              <text x={point.x} y={labelStart} textAnchor="middle" className="fill-[#2D4387]" fontSize="9" fontWeight="600">
                {lines.map((line, lineIndex) => <tspan key={line} x={point.x} dy={lineIndex === 0 ? 0 : 11}>{line}</tspan>)}
              </text>
            </g>
          );
        })}
        <circle cx="180" cy="180" r="65" fill="#2D4387" stroke="white" strokeWidth="5" />
        <circle cx="180" cy="180" r="70" fill="none" stroke="#e8792e" strokeWidth="1.5" />
        <text x="180" y="174" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">
          {centerTitle.split("|").map((line, index) => <tspan key={line} x="180" dy={index === 0 ? 0 : 15}>{line}</tspan>)}
        </text>
        <text x="180" y="211" textAnchor="middle" fill="#e9edf5" fontSize="7" fontWeight="700" letterSpacing=".4">{centerCaption}</text>
      </svg>
    </div>
  );
}

function ScopeMap({ centerTitle, centerCaption, items }: Pick<SpecialtyScopeSectionProps, "centerTitle" | "centerCaption" | "items">) {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mx-auto relative z-10 w-fit max-w-full rounded-2xl bg-[#2D4387] px-6 py-3 text-center text-white shadow-sm">
        <strong className="block font-serif text-lg leading-tight">{centerTitle}</strong>
        <span className="block text-[10px] font-bold uppercase tracking-wide text-white/80">{centerCaption}</span>
      </div>
      <div aria-hidden="true" className="mx-auto h-6 w-px bg-[#3C84C1]" />
      <div className="rounded-t-2xl border-t-2 border-[#3C84C1] bg-[#F7F0E8] p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ label, icon }, index) => {
            const Icon = icon ?? defaultIcons[index % defaultIcons.length] ?? Activity;
            return (
            <div key={label} className="flex min-h-16 items-center gap-3 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-[#2D4387]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e8792e] text-[#2D4387]"><Icon size={18} aria-hidden="true" /></span>
              <span>{label.replaceAll("|", " ")}</span>
            </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FollowUpPanel({ panel }: { panel: ExtraPanel }) {
  return (
    <div className="mx-auto mt-5 max-w-5xl">
      {panel.notice && <div className="mb-4 rounded-md border-l-4 border-[#e8792e] bg-[#fff2dc] px-3 py-2 text-xs text-[#704b18]"><strong className="mr-2">AWAITING CONFIRMATION</strong>{panel.notice}</div>}
      <h3 className="mb-3 font-serif text-lg font-bold text-[#2D4387]">{panel.title}</h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {panel.cards.map(({ label, icon: Icon = Activity }) => (
          <article key={label} className="flex min-h-28 flex-col items-center justify-center rounded-xl bg-[#F7F0E8] p-3 text-center">
            <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#e8792e] bg-white text-[#2D4387]"><Icon size={18} aria-hidden="true" /></span>
            <strong className="text-xs leading-snug text-[#2D4387]">{label.replaceAll("|", " ")}</strong>
            {panel.notice && <span className="mt-1 text-[10px] text-[#8E201A]">[confirm details]</span>}
          </article>
        ))}
      </div>
      {panel.closing && <p className="mt-3 rounded-xl bg-[#F7F0E8] px-4 py-3 text-sm text-[#333]">{panel.closing}</p>}
    </div>
  );
}

export default function SpecialtyScopeSection(props: SpecialtyScopeSectionProps) {
  const { title, code, description, centerTitle, centerCaption, items, layout = "wheel", panel } = props;
  return (
    <section className="border-b border-[#dfe3ec] bg-white py-12 sm:py-16">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div className="mb-5">
          <h2 className="text-2xl font-serif font-semibold tracking-tight text-[#2D4387] sm:text-3xl">{title}</h2>
          <span className="bvh-rule" />
        </div>
        <div className="mb-4 rounded-md border-l-4 border-[#3C84C1] bg-[#E8F1FA] px-3 py-2 text-xs text-[#24466b] sm:text-sm">
          <strong className="mr-2">{code}</strong>{description}
        </div>
        {layout === "wheel" ? <ScopeWheel title={title} centerTitle={centerTitle} centerCaption={centerCaption} items={items} /> : <ScopeMap centerTitle={centerTitle} centerCaption={centerCaption} items={items} />}
        {panel && <FollowUpPanel panel={panel} />}
      </div>
    </section>
  );
}
