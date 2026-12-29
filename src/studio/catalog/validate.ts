import { DEFAULT_FRIEND, DEFAULT_HERO, DEFAULT_VILLAIN, HAIR_COLORS, HAIR_STYLES, HATS, OUTFITS, SKINS, TOOLS, type Look } from "./looks";
import { ideaFromNumber, IDEA_TOTAL } from "./stories";
import { VEHICLES, type VehicleKind } from "./vehicles";

const int = (v: unknown, max: number, fallback: number) =>
  typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max ? v : fallback;
const color = (v: unknown, fallback: string) => (typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) ? v : fallback);
const one = <T extends string>(v: unknown, list: readonly T[], fallback: T) => (list.includes(v as T) ? (v as T) : fallback);

export function cleanLook(v: unknown, d: Look): Look {
  const o = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  return {
    name: typeof o.name === "string" && o.name.trim() ? o.name.slice(0, 24) : d.name,
    gender: one(o.gender, ["pria", "wanita", "anak"] as const, d.gender),
    skin: int(o.skin, SKINS.length, d.skin),
    hairStyle: int(o.hairStyle, HAIR_STYLES.length, d.hairStyle),
    hairColor: int(o.hairColor, HAIR_COLORS.length, d.hairColor),
    outfit: one(o.outfit, OUTFITS, d.outfit),
    top: color(o.top, d.top),
    bottom: color(o.bottom, d.bottom),
    hat: one(o.hat, HATS, d.hat),
    tool: one(o.tool, TOOLS, d.tool),
    glasses: o.glasses === true,
    mustache: o.mustache === true,
  };
}

export function cleanFilmConfig(v: unknown) {
  const o = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  const idea = typeof o.idea === "number" ? Math.min(IDEA_TOTAL, Math.max(1, Math.floor(o.idea) || 1)) : 1;
  return {
    idea,
    hero: cleanLook(o.hero, DEFAULT_HERO),
    friend: cleanLook(o.friend, DEFAULT_FRIEND),
    villain: cleanLook(o.villain, DEFAULT_VILLAIN),
    style: typeof o.style === "number" && o.style >= 0 && o.style < 5 ? Math.floor(o.style) : undefined,
    vehicle: VEHICLES.some((x) => x[0] === o.vehicle) ? (o.vehicle as VehicleKind) : undefined,
    title: ideaFromNumber(idea).title,
  };
}
