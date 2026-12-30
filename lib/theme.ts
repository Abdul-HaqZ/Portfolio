/**
 * Theme engine.
 *
 * Manual choices: "mid" (the default for first-time visitors) | "day" |
 * "night" — fixed palettes in globals.css under [data-theme]. "auto"
 * remains available in the chooser and interpolates the same CSS
 * variables by local time of day, updated every minute: night → morning
 * light → midday → afternoon → dusk → night, little by little. A stored
 * choice always wins over the Mid default.
 *
 * Contrast safety: background/accent channels interpolate smoothly, but
 * text channels flip on a steep curve near the light/dark crossing, so
 * text is never mid-grey on a mid-grey ground. Verified at simulated
 * hours 6, 9, 13, 17, 19, 22.
 */

export type ThemeChoice = "mid" | "day" | "night" | "auto";
export const DEFAULT_THEME_CHOICE: ThemeChoice = "mid";
export const THEME_STORAGE_KEY = "theme-choice";

type Channels = [number, number, number];
type Palette = Record<string, Channels>;

const NIGHT: Palette = {
  "navy-600": [34, 52, 90], "navy-700": [22, 35, 61], "navy-800": [14, 22, 40],
  "navy-900": [10, 15, 28], "navy-950": [5, 8, 15],
  "accent-300": [94, 234, 212], "accent-400": [45, 212, 191], "accent-500": [20, 184, 166],
  "accent-600": [13, 148, 136], "accent-700": [15, 118, 110],
  "slate-100": [241, 245, 249], "slate-200": [226, 232, 240], "slate-300": [203, 213, 225],
  "slate-500": [100, 116, 139], white: [255, 255, 255],
  muted: [148, 163, 184], faint: [130, 150, 177], line: [148, 163, 184], grid: [148, 163, 184],
};

const DAY: Palette = {
  "navy-600": [203, 216, 230], "navy-700": [226, 234, 242], "navy-800": [238, 243, 248],
  "navy-900": [255, 255, 255], "navy-950": [247, 249, 252],
  "accent-300": [17, 94, 89], "accent-400": [15, 118, 110], "accent-500": [13, 148, 136],
  "accent-600": [17, 94, 89], "accent-700": [19, 78, 74],
  "slate-100": [15, 23, 42], "slate-200": [30, 41, 59], "slate-300": [51, 65, 85],
  "slate-500": [100, 116, 139], white: [11, 18, 32],
  muted: [71, 85, 105], faint: [91, 107, 130], line: [15, 23, 42], grid: [15, 23, 42],
};

/** Morning: day palette warmed by early light. */
const MORNING: Palette = {
  ...DAY,
  "navy-600": [216, 211, 198], "navy-700": [236, 230, 216], "navy-800": [245, 240, 229],
  "navy-900": [255, 252, 245], "navy-950": [250, 246, 238],
  "accent-400": [13, 122, 105],
};

/** Afternoon: day palette, slightly deeper ground. */
const AFTERNOON: Palette = {
  ...DAY,
  "navy-800": [233, 238, 245], "navy-950": [243, 246, 250],
};

/** Dusk: the "mid" palette, warmed. Dark ground, light text. */
const DUSK: Palette = {
  "navy-600": [86, 82, 112], "navy-700": [62, 60, 90], "navy-800": [48, 47, 72],
  "navy-900": [38, 37, 58], "navy-950": [29, 28, 46],
  "accent-300": [94, 234, 212], "accent-400": [45, 212, 191], "accent-500": [20, 184, 166],
  "accent-600": [13, 148, 136], "accent-700": [15, 118, 110],
  "slate-100": [241, 245, 249], "slate-200": [226, 232, 240], "slate-300": [203, 213, 225],
  "slate-500": [148, 163, 184], white: [255, 255, 255],
  muted: [190, 188, 208], faint: [164, 162, 188], line: [190, 188, 208], grid: [190, 188, 208],
};

/**
 * Keyframes by local hour. `flip` marks segments crossing light↔dark:
 * "toLight" (dawn) flips text early, "toDark" (dusk) flips text late,
 * keeping contrast safe through the crossing.
 */
export const AUTO_KEYFRAMES: { hour: number; palette: Palette; flip?: "toLight" | "toDark" }[] = [
  { hour: 0, palette: NIGHT },
  { hour: 5, palette: NIGHT, flip: "toLight" },
  { hour: 7.5, palette: MORNING },
  { hour: 10, palette: DAY },
  { hour: 13, palette: DAY },
  { hour: 16.5, palette: AFTERNOON, flip: "toDark" },
  { hour: 19, palette: DUSK },
  { hour: 21, palette: NIGHT },
  { hour: 24, palette: NIGHT },
];

const TEXT_VARS = new Set([
  "slate-100", "slate-200", "slate-300", "slate-500", "white", "muted", "faint", "line", "grid",
]);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: Channels, b: Channels, t: number): Channels =>
  a.map((v, i) => Math.round(v + (b[i] - v) * t)) as Channels;

/** Interpolated palette for a fractional local hour (0–24). */
export function autoPaletteAt(hour: number): Palette {
  const h = ((hour % 24) + 24) % 24;
  let i = 0;
  while (i < AUTO_KEYFRAMES.length - 2 && AUTO_KEYFRAMES[i + 1].hour <= h) i++;
  const from = AUTO_KEYFRAMES[i];
  const to = AUTO_KEYFRAMES[i + 1];
  const span = to.hour - from.hour || 1;
  const t = clamp01((h - from.hour) / span);
  // Crossing segments: tint/accent drift gradually, but the ground moves
  // through the mid-grey zone on a steep curve and text flips just after
  // the ground crosses, so contrast never collapses at dawn or dusk.
  const smooth = (x: number) => { const c = clamp01(x); return c * c * (3 - 2 * c); };
  const tGround =
    from.flip === "toLight" ? smooth((t - 0.6) / 0.18)
    : from.flip === "toDark" ? smooth((t - 0.5) / 0.18)
    : t;
  const tText =
    from.flip === "toLight" ? clamp01((t - 0.68) / 0.03)
    : from.flip === "toDark" ? clamp01((t - 0.58) / 0.03)
    : t;
  const out: Palette = {};
  for (const key of Object.keys(from.palette)) {
    const u = TEXT_VARS.has(key) ? tText : key.startsWith("navy-") ? tGround : t;
    out[key] = mix(from.palette[key], to.palette[key], u);
  }
  return out;
}

function luminance([r, g, b]: Channels): number {
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

const CURSOR_DARK =
  "radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(204,251,241,0.45) 35%, rgba(45,212,191,0.18) 60%, transparent 72%)";
const CURSOR_LIGHT =
  "radial-gradient(circle, rgba(15,118,110,0.5) 0%, rgba(20,184,166,0.32) 35%, rgba(45,212,191,0.14) 60%, transparent 72%)";

/** Apply a choice to <html>. Auto writes interpolated variables inline. */
export function applyThemeChoice(choice: ThemeChoice, now = new Date()) {
  const root = document.documentElement;
  root.dataset.themeChoice = choice;
  if (choice !== "auto") {
    root.dataset.theme = choice;
    root.style.colorScheme = choice === "day" ? "light" : "dark";
    for (const key of Object.keys(NIGHT)) root.style.removeProperty(`--${key}`);
    root.style.removeProperty("--cursor-dot");
    root.style.removeProperty("--cursor-blend");
    return;
  }
  const hour = now.getHours() + now.getMinutes() / 60;
  const palette = autoPaletteAt(hour);
  const light = luminance(palette["navy-950"]) > 0.35;
  root.dataset.theme = light ? "day" : hour >= 16.5 && hour < 21 ? "mid" : "night";
  root.style.colorScheme = light ? "light" : "dark";
  for (const [key, ch] of Object.entries(palette)) {
    root.style.setProperty(`--${key}`, ch.join(" "));
  }
  root.style.setProperty("--cursor-dot", light ? CURSOR_LIGHT : CURSOR_DARK);
  root.style.setProperty("--cursor-blend", light ? "multiply" : "screen");
}

export function storedThemeChoice(): ThemeChoice {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    if (v === "day" || v === "mid" || v === "night" || v === "auto") return v;
  } catch {
    /* storage unavailable */
  }
  return DEFAULT_THEME_CHOICE;
}

/**
 * No-flash init script, inlined in <head> by the layout. Self-contained:
 * embeds the keyframes and the same interpolation, runs before paint.
 */
export const themeInitScript = `(function(){try{
var K=${JSON.stringify(AUTO_KEYFRAMES.map((k) => ({ h: k.hour, f: k.flip ?? null, p: k.palette })))};
var T={"slate-100":1,"slate-200":1,"slate-300":1,"slate-500":1,"white":1,"muted":1,"faint":1,"line":1,"grid":1};
var c=localStorage.getItem("${THEME_STORAGE_KEY}");
if(c!=="day"&&c!=="mid"&&c!=="night"&&c!=="auto")c="${DEFAULT_THEME_CHOICE}";
var r=document.documentElement;r.dataset.themeChoice=c;
if(c!=="auto"){r.dataset.theme=c;r.style.colorScheme=c==="day"?"light":"dark";return;}
var n=new Date(),h=n.getHours()+n.getMinutes()/60,i=0;
while(i<K.length-2&&K[i+1].h<=h)i++;
var a=K[i],b=K[i+1],t=Math.min(1,Math.max(0,(h-a.h)/((b.h-a.h)||1)));
var sm=function(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
var tg=a.f==="toLight"?sm((t-0.6)/0.18):a.f==="toDark"?sm((t-0.5)/0.18):t;
var tt=a.f==="toLight"?Math.min(1,Math.max(0,(t-0.68)/0.03)):a.f==="toDark"?Math.min(1,Math.max(0,(t-0.58)/0.03)):t;
var bg=null;
for(var k in a.p){var u=T[k]?tt:(k.indexOf("navy-")===0?tg:t);var v=a.p[k].map(function(x,j){return Math.round(x+(b.p[k][j]-x)*u)});r.style.setProperty("--"+k,v.join(" "));if(k==="navy-950")bg=v;}
var lum=bg?(0.2126*bg[0]+0.7152*bg[1]+0.0722*bg[2])/255:0;
var light=lum>0.62;
r.dataset.theme=light?"day":(h>=16.5&&h<21?"mid":"night");
r.style.colorScheme=light?"light":"dark";
r.style.setProperty("--cursor-dot",light?"${CURSOR_LIGHT}":"${CURSOR_DARK}");
r.style.setProperty("--cursor-blend",light?"multiply":"screen");
}catch(e){document.documentElement.dataset.theme="${DEFAULT_THEME_CHOICE}";}})();`;
