import Image from "next/image";

const specialtyIconFiles: Record<string, string> = {
  "general-medicine": "GEN-ICN-01.svg",
  paediatrics: "PAE-ICN-01.svg",
  ophthalmology: "OPH-ICN-01.svg",
  "obstetrics-gynaecology": "OBG-ICN-01.svg",
  anaesthesiology: "ANA-ICN-01.svg",
  "radio-diagnosis": "RAD-ICN-01.svg",
  urology: "URO-ICN-01.svg",
  cardiology: "CAR-ICN-01.svg",
};

export function getSpecialtyIconPath(key: string): string {
  const normalized = key
    .toLowerCase()
    .replace(/\b(dnb|drnb|diploma in|drd)\b/g, "")
    .replace(/&/g, "-")
    .replace(/[^a-z]+/g, "-")
    .replace(/^-|-$/g, "");
  const file = specialtyIconFiles[normalized] ?? specialtyIconFiles["general-medicine"];
  return `/icons/${file}`;
}

export default function SpecialtyIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <Image
      src={getSpecialtyIconPath(name)}
      alt=""
      width={96}
      height={96}
      className={className}
      aria-hidden="true"
    />
  );
}
