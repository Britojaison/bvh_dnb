import { createLucideIcon } from "lucide-react";

// SVG paths copied from the supplied Radio Diagnosis mockup's inline icons.
export const RadClock = createLucideIcon("RadClock", [
  ["circle", { key: "0", cx: "12", cy: "12", r: "9" }],
  ["path", { key: "1", d: "M12 7v5l3.2 2" }],
]);

export const RadVessel = createLucideIcon("RadVessel", [
  ["path", { key: "0", d: "M4 20c4 0 4-6 8-6s4-8 8-8" }],
  ["circle", { key: "1", cx: "20", cy: "6", r: "1.5" }],
  ["path", { key: "2", d: "M3 21l2-2" }],
]);

export const RadFaculty = createLucideIcon("RadFaculty", [
  ["circle", { key: "0", cx: "9", cy: "8", r: "3.5" }],
  ["path", { key: "1", d: "M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3A6.5 6.5 0 0 1 21.5 20" }],
]);

export const RadModality = createLucideIcon("RadModality", [
  ["circle", { key: "0", cx: "12", cy: "12", r: "9" }],
  ["circle", { key: "1", cx: "12", cy: "12", r: "4" }],
  ["path", { key: "2", d: "M12 3v2M12 19v2" }],
]);

export const RadXray = createLucideIcon("RadXray", [
  ["rect", { key: "0", x: "4", y: "3", width: "16", height: "18", rx: "2" }],
  ["path", { key: "1", d: "M12 6v12M8.5 8.5h7M8 11.5h8M8.5 14.5h7" }],
]);

export const RadPetCt = createLucideIcon("RadPetCt", [
  ["circle", { key: "0", cx: "12", cy: "12", r: "9" }],
  ["path", { key: "1", d: "M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9M12 3C9.5 5.5 8.2 8.5 8.2 12s1.3 6.5 3.8 9" }],
]);

export const RadUltrasound = createLucideIcon("RadUltrasound", [
  ["path", { key: "0", d: "M10 3h4v7l2 3H8l2-3zM8 13a4 4 0 0 0 8 0" }],
  ["path", { key: "1", d: "M5 20c2-2 4.5-3 7-3s5 1 7 3" }],
]);

export const RadDexa = createLucideIcon("RadDexa", [
  ["path", { key: "0", d: "M9 7.5l7.5 7.5M6.8 9.7a2.3 2.3 0 1 1-1.6-3.9 2.3 2.3 0 1 1 3.9-1.6zM17.2 14.3a2.3 2.3 0 1 1 1.6 3.9 2.3 2.3 0 1 1-3.9 1.6z" }],
]);

export const RadMammography = createLucideIcon("RadMammography", [
  ["circle", { key: "0", cx: "12", cy: "6", r: "3" }],
  ["path", { key: "1", d: "M6.5 21v-4.5a5.5 5.5 0 0 1 11 0V21" }],
]);

export const RadMri = createLucideIcon("RadMri", [
  ["circle", { key: "0", cx: "12", cy: "12", r: "9" }],
  ["circle", { key: "1", cx: "12", cy: "12", r: "5" }],
  ["circle", { key: "2", cx: "12", cy: "12", r: "1.5" }],
]);

export const RadDrainage = createLucideIcon("RadDrainage", [
  ["path", { key: "0", d: "M9 3h6M10 3v6l-5.2 8.8A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-3.2L14 9V3M7.4 15h9.2" }],
]);

export const RadEmbolisation = createLucideIcon("RadEmbolisation", [
  ["path", { key: "0", d: "M12 3s6 6.8 6 11a6 6 0 0 1-12 0c0-4.2 6-11 6-11z" }],
]);

export const RadVascular = createLucideIcon("RadVascular", [
  ["path", { key: "0", d: "M12 5.5A3 3 0 0 0 6.6 4.3 3 3 0 0 0 4 9a3.2 3.2 0 0 0 .5 5.8A3.2 3.2 0 0 0 8 20a3 3 0 0 0 4-1.5zM12 5.5a3 3 0 0 1 5.4-1.2A3 3 0 0 1 20 9a3.2 3.2 0 0 1-.5 5.8A3.2 3.2 0 0 1 16 20a3 3 0 0 1-4-1.5z" }],
]);

export const RadMonitor = createLucideIcon("RadMonitor", [
  ["rect", { key: "0", x: "3", y: "4", width: "18", height: "12", rx: "2" }],
  ["path", { key: "1", d: "M8 20h8M12 16v4M6.5 10h2.5l1.5-2 2 4 1.5-2h3.5" }],
]);
