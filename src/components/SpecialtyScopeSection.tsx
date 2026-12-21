import { Activity, Ambulance, Baby, BookOpen, Brain, Building2, CircleDot, Droplet, Eye, FlaskConical, Gauge, HeartPulse, Leaf, Microscope, MonitorActivity, PenLine, PersonStanding, Ribbon, ScanLine, Stethoscope, Syringe, Waves } from "lucide-react";

type ScopeIconProps = {
  className?: string;
  size?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  "aria-hidden"?: boolean;
};
type ScopeIcon = React.ComponentType<ScopeIconProps>;
type ScopeItem = { label: string; icon?: ScopeIcon };
type ExtraPanel = {
  title: string;
  notice?: string;
  cards: ScopeItem[];
  closing?: string;
  closingIcon?: ScopeIcon;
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

function LungsIcon({ className, size = 18, x, y, width, height, ...props }: ScopeIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} x={x} y={y} width={width ?? size} height={height ?? size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3v8" />
      <path d="M10 11c-1.2-2.1-2.3-3.2-3.3-3.2C4.5 7.8 3.2 12 3.2 15.8c0 2.5 1.2 3.7 3.4 3.7 2.2 0 3.8-1.2 4.7-3.6V11Z" />
      <path d="M14 11c1.2-2.1 2.3-3.2 3.3-3.2 2.2 0 3.5 4.2 3.5 8 0 2.5-1.2 3.7-3.4 3.7-2.2 0-3.8-1.2-4.7-3.6V11Z" />
    </svg>
  );
}

function iconForLabel(label: string): ScopeIcon {
  const value = label.toLowerCase().replaceAll("|", " ");
  if (/emergency|ambulance/.test(value)) return Ambulance;
  if (/critical care|\bicu\b|intensive care|hdu/.test(value)) return MonitorActivity;
  if (/pulmon|respirat|lung|airway/.test(value)) return LungsIcon;
  if (/cardio|heart|coronary|cardiac|pci|echo/.test(value)) return HeartPulse;
  if (/neuro|brain|stroke/.test(value)) return Brain;
  if (/onco|cancer|haemat|hemat/.test(value)) return Ribbon;
  if (/endocrin|diabetes|research|thesis|laboratory|\blab\b/.test(value)) return FlaskConical;
  if (/cornea|retina|\brop\b/.test(value)) return CircleDot;
  if (/glaucoma/.test(value)) return Gauge;
  if (/oculoplasty/.test(value)) return PenLine;
  if (/paediatric|pediatric/.test(value)) return PersonStanding;
  if (/ophthalm|eye|vision/.test(value)) return Eye;
  if (/urolog|renal|kidney|nephro|gastro|digest|liver|hepat|endoscop/.test(value)) return Droplet;
  if (/radiol|imaging|scan|\bct\b|\bmri\b|ultrasound/.test(value)) return ScanLine;
  if (/infect|microbiology/.test(value)) return Microscope;
  if (/nature|naturopath|wellness|nutrition/.test(value)) return Leaf;
  if (/allergy/.test(value)) return Leaf;
  if (/\bent\b|otolaryng/.test(value)) return Waves;
  if (/neonat|newborn|infant/.test(value)) return PersonStanding;
  if (/library|academic|teaching|education|logbook/.test(value)) return BookOpen;
  if (/facility|hospital|ward|unit|centre|center/.test(value)) return Building2;
  if (/surgery|surgical|operative|lapar|robotic|procedure|intervention/.test(value)) return Syringe;
  if (/anaesth|anesth|perioperat|pain management/.test(value)) return Stethoscope;
  if (/immuni|vaccine/.test(value)) return Syringe;
  if (/obstet|gynaec|gynec|maternal|labour|fertil|perinat/.test(value)) return Baby;
  return Activity;
}

function polar(radius: number, angle: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: Number((200 + radius * Math.cos(radians)).toFixed(2)),
    y: Number((200 + radius * Math.sin(radians)).toFixed(2)),
  };
}

function wedgePath(start: number, end: number) {
  const outerStart = polar(184, start);
  const outerEnd = polar(184, end);
  const innerEnd = polar(78, end);
  const innerStart = polar(78, start);
  const largeArc = end - start > 180 ? 1 : 0;
  return `M ${outerStart.x} ${outerStart.y} A 184 184 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y} L ${innerEnd.x} ${innerEnd.y} A 78 78 0 ${largeArc} 0 ${innerStart.x} ${innerStart.y} Z`;
}

function wrapLines(values: string[], maxChars: number) {
  const lines: string[] = [];
  for (const value of values) {
    let line = "";
    const words = value.trim().split(/\s+/).flatMap((word) => {
      if (word.length <= maxChars) return [word];
      const hyphen = word.indexOf("-");
      if (hyphen > 0 && hyphen < word.length - 1) {
        const firstPart = `${word.slice(0, hyphen)}-`;
        const secondPart = word.slice(hyphen + 1);
        if (firstPart.length <= maxChars && secondPart.length <= maxChars) {
          return [firstPart, secondPart];
        }
      }
      const chunks = word.match(new RegExp(`.{1,${maxChars}}`, "g")) ?? [word];
      return chunks;
    });
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (line && candidate.length > maxChars) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

function ScopeWheel({ title, centerTitle, centerCaption, items }: Pick<SpecialtyScopeSectionProps, "title" | "centerTitle" | "centerCaption" | "items">) {
  const slice = 360 / items.length;
  const labelMaxChars = items.length <= 6 ? 15 : items.length <= 8 ? 14 : 10;
  const labelFontSize = items.length <= 6 ? 9 : 8;
  return (
    <div className="mx-auto w-full max-w-[560px]">
      <svg viewBox="0 0 400 400" role="img" aria-label={`${title} scope wheel`} className="h-auto w-full overflow-visible">
        <circle cx="200" cy="200" r="190" fill="white" stroke="#dfe3ec" strokeWidth="1" />
        {items.map((item, index) => {
          const start = -90 + index * slice + 1.5;
          const end = -90 + (index + 1) * slice - 1.5;
          const mid = (start + end) / 2;
          const point = polar(130, mid);
          const Icon = item.icon ?? iconForLabel(item.label);
          const lines = wrapLines(item.label.split("|"), labelMaxChars);
          const lineHeight = 9;
          // Keep the wrapped label outward from the hub while leaving a clear
          // gap below the icon circle.
          const labelStart = point.y + 28 - ((lines.length - 1) * lineHeight) / 2;
          return (
            <g key={item.label}>
              <path d={wedgePath(start, end)} fill={wheelColors[index % 2]} stroke="white" strokeWidth="2" />
              <circle cx={point.x} cy={point.y - 11} r="16" fill="white" stroke="#e8792e" strokeWidth="1" />
              <Icon x={point.x - 7} y={point.y - 18} width={14} height={14} className="text-[#2D4387]" aria-hidden={true} />
              <text x={point.x} y={labelStart} textAnchor="middle" className="fill-[#2D4387]" fontSize={labelFontSize} fontWeight="600">
                {lines.map((line, lineIndex) => <tspan key={`${line}-${lineIndex}`} x={point.x} dy={lineIndex === 0 ? 0 : lineHeight}>{line}</tspan>)}
              </text>
            </g>
          );
        })}
        <circle cx="200" cy="200" r="73" fill="#2D4387" stroke="white" strokeWidth="5" />
        <circle cx="200" cy="200" r="78" fill="none" stroke="#e8792e" strokeWidth="1.5" />
        {(() => {
          const titleLines = wrapLines(centerTitle.split("|"), 15);
          const captionLines = wrapLines(centerCaption.split("|"), 25);
          const titleStart = 200 - titleLines.length * 6;
          const captionStart = 238 - ((captionLines.length - 1) * 8) / 2;
          return <>
            <text x="200" y={titleStart} textAnchor="middle" fill="white" fontSize="11" fontWeight="700">
              {titleLines.map((line, index) => <tspan key={`${line}-${index}`} x="200" dy={index === 0 ? 0 : 13}>{line}</tspan>)}
            </text>
            <text x="200" y={captionStart} textAnchor="middle" fill="#e9edf5" fontSize="6.5" fontWeight="700" letterSpacing=".3">
              {captionLines.map((line, index) => <tspan key={`${line}-${index}`} x="200" dy={index === 0 ? 0 : 8}>{line}</tspan>)}
            </text>
          </>;
        })()}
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
          {items.map(({ label, icon }) => {
            const Icon = icon ?? iconForLabel(label);
            return (
            <div key={label} className="flex min-h-16 items-center gap-3 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-[#2D4387]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e8792e] text-[#2D4387]"><Icon size={18} aria-hidden={true} /></span>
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
  const ClosingIcon = panel.closingIcon ?? iconForLabel(panel.closing ?? "");
  return (
    <div className="mx-auto mt-5 max-w-5xl">
      {panel.notice && <div className="mb-4 rounded-md border-l-4 border-[#e8792e] bg-[#fff2dc] px-3 py-2 text-xs text-[#704b18]"><strong className="mr-2">AWAITING CONFIRMATION</strong>{panel.notice}</div>}
      <h3 className="mb-3 font-serif text-lg font-bold text-[#2D4387]">{panel.title}</h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {panel.cards.map(({ label, icon }) => {
          const Icon = icon ?? iconForLabel(label);
          return (
          <article key={label} className="flex min-h-28 flex-col items-center justify-center rounded-xl bg-[#F7F0E8] p-3 text-center">
            <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#e8792e] bg-white text-[#2D4387]"><Icon size={18} aria-hidden={true} /></span>
            <strong className="text-xs leading-snug text-[#2D4387]">{label.replaceAll("|", " ")}</strong>
            {panel.notice && <span className="mt-1 text-[10px] text-[#8E201A]">[confirm details]</span>}
          </article>
          );
        })}
      </div>
      {panel.closing && <div className="mt-3 flex items-center gap-3 rounded-xl bg-[#F7F0E8] px-4 py-3 text-sm text-[#333]"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e8792e] bg-white text-[#2D4387]"><ClosingIcon size={18} aria-hidden={true} /></span><p>{panel.closing}</p></div>}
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
