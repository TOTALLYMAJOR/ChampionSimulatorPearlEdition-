
import React, { useMemo, useState } from "react";
import { BarChart3, Brain, Crown, RotateCcw, Search, Swords, Target, Zap } from "lucide-react";
import { motion } from "framer-motion";

const championRows = [["Aatrox", "🩸", "Drain fighter", "fighter"], ["Ahri", "🦊", "Charm mage", "apAssassin"], ["Akali", "🥷", "AP assassin", "apAssassin"], ["Akshan", "🪃", "Grapple marksman", "marksman"], ["Alistar", "🐂", "Engage tank", "tank"], ["Amumu", "🧻", "Curse tank", "tank"], ["Annie", "🧸", "Burst mage", "mage"], ["Aphelios", "🌙", "Weapon marksman", "critCarry"], ["Ashe", "❄️", "Utility marksman", "marksman"], ["Aurelion Sol", "🐉", "Scaling mage", "mage"], ["Azir", "🐦", "Control mage", "mage"], ["Blitzcrank", "🤖", "Pick tank", "tank"], ["Brand", "🔥", "Burn mage", "mage"], ["Braum", "🛡️", "Guardian tank", "tank"], ["Caitlyn", "🔫", "Long-range marksman", "critCarry"], ["Camille", "🦿", "Precision fighter", "trueDuelist"], ["Cassiopeia", "🐍", "DPS mage", "mage"], ["Cho'Gath", "🦖", "Tank mage", "tank"], ["Corki", "✈️", "Hybrid artillery", "marksman"], ["Darius", "🪓", "Juggernaut", "fighter"], ["Diana", "🌘", "AP diver", "apAssassin"], ["Draven", "🪓", "Axe marksman", "critCarry"], ["Ekko", "⏱️", "AP assassin", "apAssassin"], ["Ezreal", "✨", "Spell-weaving marksman", "marksman"], ["Fiora", "⚔️", "True-damage duelist", "trueDuelist"], ["Fizz", "🐟", "AP assassin", "apAssassin"], ["Galio", "🗿", "Anti-mage tank", "tank"], ["Garen", "🗡️", "Juggernaut", "fighter"], ["Graves", "💣", "Burst skirmisher", "critCarry"], ["Gwen", "✂️", "AP duelist", "apAssassin"], ["Hecarim", "🐎", "Diver fighter", "fighter"], ["Irelia", "🗡️", "Blade duelist", "fighter"], ["Jhin", "🎭", "Fourth-shot marksman", "critCarry"], ["Jinx", "🎯", "Rocket marksman", "critCarry"], ["Kai'Sa", "🦋", "Hybrid marksman", "marksman"], ["Katarina", "🔪", "Reset assassin", "apAssassin"], ["Kayle", "🪽", "Scaling carry", "marksman"], ["Kayn", "🌑", "Scythe fighter", "assassin"], ["Kennen", "⚡", "AP engage", "mage"], ["Kha'Zix", "🦗", "Isolation assassin", "assassin"], ["Kindred", "🐺", "Jungle marksman", "marksman"], ["Kog'Maw", "🧪", "On-hit artillery", "marksman"], ["LeBlanc", "🎩", "AP burst assassin", "apAssassin"], ["Lee Sin", "🥋", "Skirmish fighter", "fighter"], ["Leona", "☀️", "Engage tank", "tank"], ["Lucian", "💥", "Burst marksman", "critCarry"], ["Lux", "🌟", "Burst mage", "mage"], ["Malphite", "🪨", "Armor tank", "tank"], ["Master Yi", "👁️", "Reset duelist", "trueDuelist"], ["Miss Fortune", "💋", "AoE marksman", "critCarry"], ["Morgana", "🖤", "Control mage", "mage"], ["Nasus", "🐕", "Stacking juggernaut", "fighter"], ["Nautilus", "⚓", "CC tank", "tank"], ["Orianna", "⚙️", "Control mage", "mage"], ["Pantheon", "🛡️", "Burst fighter", "assassin"], ["Pyke", "🦈", "Execute support", "assassin"], ["Qiyana", "💍", "Element assassin", "assassin"], ["Rakan", "🪶", "Engage support", "support"], ["Rammus", "🦔", "Armor tank", "tank"], ["Riven", "🗡️", "Combo fighter", "fighter"], ["Samira", "🌪️", "Combo marksman", "critCarry"], ["Senna", "🕯️", "Scaling marksman", "marksman"], ["Seraphine", "🎤", "Utility mage", "support"], ["Sett", "👊", "Brawler", "fighter"], ["Sivir", "🌀", "Ricochet marksman", "marksman"], ["Sona", "🎼", "Enchanter mage", "support"], ["Swain", "🦅", "Drain mage", "mage"], ["Syndra", "🔮", "Burst mage", "mage"], ["Thresh", "⛓️", "Hook support", "support"], ["Tristana", "🚀", "Reset marksman", "critCarry"], ["Tryndamere", "😡", "Crit duelist", "critCarry"], ["Twitch", "🐀", "Ambush marksman", "critCarry"], ["Varus", "🏹", "Poke marksman", "marksman"], ["Vayne", "🏹", "Anti-tank duelist", "trueDuelist"], ["Veigar", "🧙", "Stacking mage", "mage"], ["Vi", "🥊", "Punch fighter", "fighter"], ["Viktor", "🔧", "Scaling mage", "mage"], ["Vladimir", "🩸", "Drain mage", "mage"], ["Warwick", "🐺", "Drain fighter", "fighter"], ["Xayah", "🪶", "Feather marksman", "critCarry"], ["Yasuo", "🌬️", "Crit skirmisher", "critCarry"], ["Yone", "👹", "Dual-damage skirmisher", "critCarry"], ["Zed", "🥷", "Shadow assassin", "assassin"], ["Zeri", "⚡", "Spark marksman", "marksman"], ["Ziggs", "💣", "Artillery mage", "mage"], ["Zyra", "🌹", "Plant mage", "mage"]];

const profiles = {
  marksman: { ad: 106, ap: 0, combo: "AA > Q > AA > W > AA > E > AA > R", q: [145, 1.2, "ad", "physical"], w: [190, 0.85, "ad", "physical"], e: [130, 0.55, "ap", "magic"], r: [420, 1.0, "ad", "physical"] },
  critCarry: { ad: 114, ap: 0, combo: "AA > Q > AA > W > AA > E > AA > R", q: [130, 1.35, "ad", "physical"], w: [180, 0.95, "ad", "physical"], e: [140, 0.55, "ad", "physical"], r: [390, 1.2, "ad", "physical"] },
  mage: { ad: 88, ap: 70, combo: "Q > W > E > AA > R", q: [210, 0.85, "ap", "magic"], w: [245, 0.9, "ap", "magic"], e: [190, 0.75, "ap", "magic"], r: [520, 1.1, "ap", "magic"] },
  apAssassin: { ad: 98, ap: 55, combo: "E > Q > AA > W > Q > R", q: [190, 0.8, "ap", "magic"], w: [170, 0.75, "ap", "magic"], e: [230, 0.9, "ap", "magic"], r: [500, 1.05, "ap", "magic"] },
  assassin: { ad: 116, ap: 0, combo: "E > Q > AA > W > Q > R", q: [185, 1.1, "ad", "physical"], w: [150, 0.75, "ad", "physical"], e: [210, 0.95, "ad", "physical"], r: [480, 1.25, "ad", "physical"] },
  fighter: { ad: 116, ap: 0, combo: "Q > AA > W > Q > E > AA > R", q: [170, 1.15, "ad", "physical"], w: [160, 0.7, "ad", "physical"], e: [190, 0.9, "ad", "physical"], r: [360, 1.05, "ad", "physical"] },
  tank: { ad: 104, ap: 25, combo: "Q > W > AA > E > R", q: [150, 0.7, "ad", "physical"], w: [165, 0.6, "ap", "magic"], e: [170, 0.65, "ap", "magic"], r: [360, 0.75, "ap", "magic"] },
  support: { ad: 90, ap: 55, combo: "E > Q > AA > W > R", q: [155, 0.65, "ap", "magic"], w: [125, 0.45, "ap", "magic"], e: [145, 0.55, "ap", "magic"], r: [320, 0.9, "ap", "magic"] },
  trueDuelist: { ad: 116, ap: 0, combo: "AA > Q > AA > W > AA > E > AA > R", q: [120, 1.15, "ad", "physical"], w: [190, 0, "ad", "true"], e: [170, 0.75, "ad", "physical"], r: [330, 1.0, "ad", "physical"] },
};

const champions = Object.fromEntries(championRows.map(([name, icon, role, profileId]) => {
  const p = profiles[profileId] ?? profiles.marksman;
  const key = name.replace(/[^A-Za-z0-9]/g, "");
  const ability = (slot, label, v, source = slot === "R" ? "Execute" : "Spell combo") => ({ slot, name: label, delay: slot === "R" ? 900 : slot === "W" ? 300 : 250, base: v[0], ratio: v[1], scalingStat: v[2], damageType: v[3], source, castLock: 150 });
  return [key, {
    key, name, icon, role, baseAd: p.ad, baseAp: p.ap, defaultCombo: p.combo, profileId,
    abilities: {
      Q: ability("Q", `${name} Q`, p.q),
      W: ability("W", `${name} W`, p.w),
      E: ability("E", `${name} E`, p.e),
      R: ability("R", `${name} R`, p.r),
      AA: { slot: "AA", name: `${name} autos + crit`, delay: 0, base: 0, ratio: 1, scalingStat: "ad", damageType: "physical", source: "Autos + crit", castLock: 0 },
    }
  }];
}));

const itemCatalog = {
  kraken: { name: "Kraken Slayer", icon: "🐙", tags: "third-hit DPS", adBonus: 45, apBonus: 0, attackSpeed: 0.35, crit: 25, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0, kraken: true },
  bork: { name: "Blade of the Ruined King", icon: "🗡️", tags: "current-HP on-hit", adBonus: 40, apBonus: 0, attackSpeed: 0.25, crit: 0, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0.1, bork: true },
  ldr: { name: "Lord Dominik's Regards", icon: "🏹", tags: "armor penetration", adBonus: 35, apBonus: 0, attackSpeed: 0, crit: 25, armorPenPercent: 0.3, magicPenPercent: 0, lifesteal: 0 },
  bt: { name: "Bloodthirster", icon: "🩸", tags: "high AD sustain", adBonus: 65, apBonus: 0, attackSpeed: 0, crit: 25, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0.18 },
  ie: { name: "Infinity Edge", icon: "♾️", tags: "crit burst", adBonus: 75, apBonus: 0, attackSpeed: 0, crit: 25, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0 },
  trinity: { name: "Trinity Force", icon: "🔱", tags: "spellblade tempo", adBonus: 45, apBonus: 0, attackSpeed: 0.33, crit: 0, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0, sheen: true },
  muramana: { name: "Muramana", icon: "💧", tags: "mana spell damage", adBonus: 35, apBonus: 0, attackSpeed: 0, crit: 0, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0, muramana: true },
  serylda: { name: "Serylda's Grudge", icon: "🧊", tags: "armor pen slow", adBonus: 45, apBonus: 0, attackSpeed: 0, crit: 0, armorPenPercent: 0.3, magicPenPercent: 0, lifesteal: 0 },
  collector: { name: "The Collector", icon: "💀", tags: "execute crit", adBonus: 50, apBonus: 0, attackSpeed: 0, crit: 25, armorPenPercent: 0.12, magicPenPercent: 0, lifesteal: 0 },
  navori: { name: "Navori Flickerblade", icon: "🪶", tags: "spell crit", adBonus: 60, apBonus: 0, attackSpeed: 0.15, crit: 25, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0 },
  rageblade: { name: "Guinsoo's Rageblade", icon: "🟣", tags: "on-hit ramp", adBonus: 30, apBonus: 30, attackSpeed: 0.35, crit: 0, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0 },
  wits: { name: "Wit's End", icon: "🧠", tags: "magic on-hit", adBonus: 35, apBonus: 0, attackSpeed: 0.45, crit: 0, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0 },
  eclipse: { name: "Eclipse", icon: "🌘", tags: "duel burst", adBonus: 60, apBonus: 0, attackSpeed: 0, crit: 0, armorPenPercent: 0.18, magicPenPercent: 0, lifesteal: 0 },
  youmuu: { name: "Youmuu's Ghostblade", icon: "👻", tags: "lethality tempo", adBonus: 55, apBonus: 0, attackSpeed: 0, crit: 0, armorPenPercent: 0.15, magicPenPercent: 0, lifesteal: 0 },
  rabadon: { name: "Rabadon's Deathcap", icon: "🎩", tags: "AP amplifier", adBonus: 0, apBonus: 130, attackSpeed: 0, crit: 0, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0 },
  shadowflame: { name: "Shadowflame", icon: "🔥", tags: "magic burst", adBonus: 0, apBonus: 110, attackSpeed: 0, crit: 0, armorPenPercent: 0, magicPenPercent: 0.18, lifesteal: 0 },
  voidstaff: { name: "Void Staff", icon: "🕳️", tags: "magic pen", adBonus: 0, apBonus: 95, attackSpeed: 0, crit: 0, armorPenPercent: 0, magicPenPercent: 0.4, lifesteal: 0 },
  lichbane: { name: "Lich Bane", icon: "⚡", tags: "AP spellblade", adBonus: 0, apBonus: 115, attackSpeed: 0.08, crit: 0, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0, sheen: true },
  nashor: { name: "Nashor's Tooth", icon: "🦷", tags: "AP attack speed", adBonus: 0, apBonus: 90, attackSpeed: 0.5, crit: 0, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0, muramana: true },
  zhonyas: { name: "Zhonya's Hourglass", icon: "⌛", tags: "AP safety", adBonus: 0, apBonus: 105, attackSpeed: 0, crit: 0, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0 },
};

const presetBuilds = [
  ["kraken-bork-ldr", ["kraken", "bork", "ldr"]],
  ["kraken-bork-bt", ["kraken", "bork", "bt"]],
  ["kraken-ie-bork", ["kraken", "ie", "bork"]],
  ["muramana-trinity-serylda", ["muramana", "trinity", "serylda"]],
  ["rabadon-shadowflame-voidstaff", ["rabadon", "shadowflame", "voidstaff"]],
  ["eclipse-youmuu-collector", ["eclipse", "youmuu", "collector"]],
];

const targetPresets = {
  Squishy: { hp: 1500, armor: 47, mr: 46 },
  Bruiser: { hp: 2800, armor: 125, mr: 85 },
  Tank: { hp: 4300, armor: 230, mr: 145 },
  "Magic Wall": { hp: 3200, armor: 95, mr: 240 },
};

function clampNumber(value, min, max) {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? min : Math.min(max, Math.max(min, parsed));
}

function mitigation(rawDamage, resistance, penetrationPercent = 0) {
  if (rawDamage <= 0) return 0;
  const effectiveResistance = resistance * (1 - clampNumber(penetrationPercent, 0, 0.95));
  if (effectiveResistance >= 0) return rawDamage * (100 / (100 + effectiveResistance));
  return rawDamage * (2 - 100 / (100 - effectiveResistance));
}

function parseCombo(combo, championAbilities) {
  return combo.replaceAll("→", ">").split(">").map((x) => x.trim().toUpperCase()).filter((x) => championAbilities[x]);
}

function createBuildFromItems(itemIds, id = "custom-selected-items") {
  const items = itemIds.map((itemId) => itemCatalog[itemId]).filter(Boolean);
  const totals = items.reduce((build, item) => ({
    ...build,
    crit: build.crit + item.crit,
    adBonus: build.adBonus + item.adBonus,
    apBonus: build.apBonus + item.apBonus,
    attackSpeed: build.attackSpeed + item.attackSpeed,
    armorPenPercent: Math.min(0.75, build.armorPenPercent + item.armorPenPercent),
    magicPenPercent: Math.min(0.75, build.magicPenPercent + item.magicPenPercent),
    lifesteal: build.lifesteal + item.lifesteal,
    sheen: build.sheen || item.sheen,
    muramana: build.muramana || item.muramana,
    bork: build.bork || item.bork,
    kraken: build.kraken || item.kraken,
  }), { id, crit: 0, adBonus: 0, apBonus: 0, attackSpeed: 0.65, armorPenPercent: 0, magicPenPercent: 0, lifesteal: 0, sheen: false, muramana: false, bork: false, kraken: false });
  return { ...totals, id, name: items.map((item) => `${item.icon} ${item.name}`).join(" → ") || "No items selected", tags: items.map((item) => item.tags).join(" · ") || "custom build", items };
}

function getBuilds(customItemIds) {
  return [createBuildFromItems(customItemIds), ...presetBuilds.map(([id, itemIds]) => createBuildFromItems(itemIds, id))];
}

function getCritMultiplier(isAuto, build, critMode) {
  if (!isAuto) return 1;
  if (critMode === "none") return 1;
  if (critMode === "guaranteed") return 2;
  return 1 + build.crit / 100;
}

function applyDamagePart(part, target, build) {
  if (part.damageType === "true") return part.raw;
  const resistance = part.damageType === "magic" ? target.mr : target.armor;
  const pen = part.damageType === "magic" ? build.magicPenPercent : build.armorPenPercent;
  return mitigation(part.raw, resistance, pen);
}

function simulateBuild({ combo, baseAd, baseAp, target, build, critMode, champion, hitChance }) {
  const commands = parseCombo(combo, champion.abilities);
  const ad = baseAd + build.adBonus;
  const ap = baseAp + build.apBonus;
  let time = 0, targetHp = target.hp, total = 0, autos = 0, everyThirdAuto = 0, tempoStacks = 0, selfHealing = 0;
  const sourceTotals = { "Autos + crit": 0, "Spell combo": 0, "On-hit": 0, "Every 3rd auto": 0, "Current HP proc": 0, Execute: 0 };
  const byType = { physical: 0, magic: 0, true: 0 };
  const timeline = [];

  for (const command of commands) {
    const ability = champion.abilities[command];
    const isAuto = command === "AA";
    const hitAt = time + ability.delay;
    if (isAuto) autos += 1;

    const scalingValue = ability.scalingStat === "ad" ? ad : ap;
    const baseRaw = isAuto ? ad * getCritMultiplier(isAuto, build, critMode) : ability.base + ability.ratio * scalingValue;
    const parts = [{ label: ability.source, raw: baseRaw, damageType: ability.damageType, source: ability.source }];
    const notes = [];

    if ((command === "Q" || isAuto) && build.sheen) { parts.push({ label: "Sheen", raw: ad, damageType: "physical", source: "On-hit" }); notes.push(`Sheen +${ad.toFixed(0)}`); }
    if ((command === "Q" || isAuto) && build.muramana) { parts.push({ label: "Muramana", raw: 82, damageType: "physical", source: "On-hit" }); notes.push("Muramana +82"); }
    if ((command === "Q" || isAuto) && build.bork) { const proc = Math.max(15, targetHp * 0.06); parts.push({ label: "BORK", raw: proc, damageType: "physical", source: "Current HP proc" }); notes.push(`BORK +${proc.toFixed(0)}`); }
    if (isAuto && build.kraken && autos % 3 === 0) { everyThirdAuto += 1; parts.push({ label: "Kraken", raw: 280, damageType: "physical", source: "Every 3rd auto" }); notes.push("Kraken +280"); }

    tempoStacks = Math.min(6, tempoStacks + (isAuto ? 1 : 0));
    const tempoAmp = 1 + tempoStacks * 0.008;
    const resolvedParts = parts.map((part) => {
      const raw = part.raw * tempoAmp;
      const finalDamage = applyDamagePart({ ...part, raw }, target, build);
      return { ...part, raw, finalDamage };
    });

    const eventDamage = resolvedParts.reduce((sum, part) => sum + part.finalDamage, 0);
    const eventHealing = resolvedParts.filter((part) => part.damageType === "physical").reduce((sum, part) => sum + part.finalDamage * build.lifesteal, 0);

    for (const part of resolvedParts) { sourceTotals[part.source] += part.finalDamage; byType[part.damageType] += part.finalDamage; }

    total += eventDamage;
    selfHealing += eventHealing;
    targetHp = Math.max(0, targetHp - eventDamage);
    timeline.push({ time: hitAt, command, name: ability.name, raw: resolvedParts.reduce((s, p) => s + p.raw, 0), finalDamage: eventDamage, targetHp, parts: resolvedParts, healing: eventHealing, notes: [...notes, `Tempo ${tempoStacks}`, `Crit ${critMode}`] });
    time = hitAt + (isAuto ? Math.round(1000 / Math.max(0.2, build.attackSpeed)) : ability.castLock);
  }

  const reliability = clampNumber(hitChance, 0, 100) / 100;
  const scaledTotal = total * reliability;
  const scaledHealing = selfHealing * reliability;
  const durationMs = Math.max(250, time);
  return {
    build, ad, ap, autos, everyThirdAuto,
    total: scaledTotal,
    dps: scaledTotal / (durationMs / 1000),
    targetHp: Math.max(0, target.hp - scaledTotal),
    killConfirmed: scaledTotal >= target.hp,
    timeline: timeline.map((event) => ({ ...event, raw: event.raw * reliability, finalDamage: event.finalDamage * reliability, healing: event.healing * reliability, parts: event.parts.map((p) => ({ ...p, raw: p.raw * reliability, finalDamage: p.finalDamage * reliability })) })),
    byType: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, v * reliability])),
    sourceTotals: Object.fromEntries(Object.entries(sourceTotals).map(([k, v]) => [k, v * reliability])),
    selfHealing: scaledHealing,
    durationMs,
    reliability,
  };
}

function normalizeScores(results, selector) {
  const values = results.map(selector);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = Math.max(1, max - min);
  return Object.fromEntries(results.map((result) => [result.build.id, (selector(result) - min) / spread]));
}

function scoreResults(results, target, intent) {
  const weightMap = {
    Burst: { damage: 0.5, dps: 0.2, antiTank: 0.08, sustain: 0.04, execution: 0.18 },
    DPS: { damage: 0.26, dps: 0.42, antiTank: 0.08, sustain: 0.06, execution: 0.18 },
    "Anti-Tank": { damage: 0.24, dps: 0.25, antiTank: 0.34, sustain: 0.03, execution: 0.14 },
    Sustain: { damage: 0.16, dps: 0.16, antiTank: 0.04, sustain: 0.48, execution: 0.16 },
    Hybrid: { damage: 0.28, dps: 0.28, antiTank: 0.18, sustain: 0.08, execution: 0.18 },
  };
  const weights = weightMap[intent] ?? weightMap.Hybrid;
  const damage = normalizeScores(results, (r) => r.total);
  const dps = normalizeScores(results, (r) => r.dps);
  const antiTank = normalizeScores(results, (r) => r.sourceTotals["Current HP proc"] + r.sourceTotals["Every 3rd auto"] + r.build.armorPenPercent * (target.armor + target.hp / 40));
  const sustain = normalizeScores(results, (r) => r.selfHealing);
  const execution = normalizeScores(results, (r) => (r.killConfirmed ? 1 : Math.max(0, 1 - r.targetHp / target.hp)));
  return results.map((result) => ({ ...result, score: Math.round(1000 * (damage[result.build.id] * weights.damage + dps[result.build.id] * weights.dps + antiTank[result.build.id] * weights.antiTank + sustain[result.build.id] * weights.sustain + execution[result.build.id] * weights.execution)) }));
}

function runSimulation(args) {
  return scoreResults(getBuilds(args.customItemIds).map((build) => simulateBuild({ ...args, build })), args.target, args.intent).sort((a, b) => b.score - a.score);
}

function StatCard({ label, value, tone = "cyan" }) {
  const toneClass = tone === "red" ? "text-rose-300" : tone === "yellow" ? "text-yellow-300" : tone === "purple" ? "text-violet-300" : "text-cyan-300";
  return <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-3"><div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{label}</div><div className={`mt-1 text-2xl font-black ${toneClass}`}>{value}</div></div>;
}

function BarRow({ label, value, max }) {
  return <div className="grid grid-cols-[112px_1fr_54px] items-center gap-3 text-sm"><div className="truncate text-slate-300">{label}</div><div className="h-2 rounded-full bg-slate-800"><div className="h-2 rounded-full bg-cyan-300" style={{ width: `${Math.min(100, (value / max) * 100)}%` }} /></div><strong className="text-right text-slate-100">{Math.round(value)}</strong></div>;
}

function PartBreakdown({ parts }) {
  return <div className="mt-2 space-y-1">{parts.map((part, index) => <div key={`${part.label}-${index}`} className="flex justify-between rounded-lg bg-slate-950/70 px-2 py-1 text-[11px] text-slate-400"><span>{part.label} · {part.damageType}</span><span>{part.raw.toFixed(0)} raw → {part.finalDamage.toFixed(0)}</span></div>)}</div>;
}

export default function App() {
  const [championId, setChampionId] = useState("Jinx");
  const champion = champions[championId] ?? champions.Jinx;
  const [combo, setCombo] = useState(champion.defaultCombo);
  const [baseAd, setBaseAd] = useState(champion.baseAd);
  const [baseAp, setBaseAp] = useState(champion.baseAp);
  const [target, setTarget] = useState(targetPresets.Squishy);
  const [targetPreset, setTargetPreset] = useState("Squishy");
  const [intent, setIntent] = useState("DPS");
  const [hitChance, setHitChance] = useState(100);
  const [critMode, setCritMode] = useState("expected");
  const [customItemIds, setCustomItemIds] = useState(["kraken", "bork", "ldr"]);
  const [search, setSearch] = useState("");

  const safeTarget = useMemo(() => ({ hp: clampNumber(target.hp, 1, 10000), armor: clampNumber(target.armor, -100, 500), mr: clampNumber(target.mr, -100, 500) }), [target]);
  const results = useMemo(() => runSimulation({ combo, baseAd, baseAp, target: safeTarget, intent, hitChance, critMode, champion, customItemIds }), [combo, baseAd, baseAp, safeTarget, intent, hitChance, critMode, champion, customItemIds]);
  const leader = results[0];
  const maxSource = Math.max(...Object.values(leader.sourceTotals), 1);
  const championOptions = Object.entries(champions).filter(([, champ]) => `${champ.name} ${champ.role}`.toLowerCase().includes(search.toLowerCase()));
  const chips = ["Burst", "DPS", "Anti-Tank", "Sustain", "Hybrid"];
  const physicalShare = leader.total ? Math.round((leader.byType.physical / leader.total) * 100) : 0;
  const magicShare = leader.total ? Math.round((leader.byType.magic / leader.total) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#07111f] text-slate-100">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(34,211,238,0.18),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(124,58,237,0.16),transparent_24%),linear-gradient(180deg,rgba(15,23,42,0.25),rgba(2,6,23,0.95))]" />
      <div className="relative mx-auto max-w-7xl p-3 md:p-6">
        <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 flex flex-col gap-3 rounded-2xl border border-slate-700/70 bg-slate-950/60 p-4 shadow-2xl md:flex-row md:items-end md:justify-between">
          <div><div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.24em] text-cyan-300"><Brain size={15} /> Precision Damage Engine</div><h1 className="mt-1 text-2xl font-black md:text-4xl">League Combat Lab</h1><p className="mt-1 max-w-3xl text-sm text-slate-400">70+ champions, selectable custom item trios, per-source mitigation, hit chance, crit models, timeline breakdowns, and build ranking.</p></div>
          <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-black text-cyan-200">{Object.keys(champions).length} champions</div>
        </motion.header>

        <div className="grid gap-4 lg:grid-cols-[1.25fr_0.85fr]">
          <section className="space-y-4">
            <div className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-4 shadow-xl">
              <div className="flex items-start gap-3"><div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-cyan-300 bg-gradient-to-br from-pink-400 to-cyan-500 text-3xl">{champion.icon}</div><div className="min-w-0 flex-1"><div className="text-xs font-black uppercase tracking-widest text-violet-300">Selected champion · {champion.role}</div><h2 className="truncate text-2xl font-black">{champion.name}</h2><p className="text-sm text-slate-400">{leader.build.name}</p><div className="mt-3 inline-flex rounded-full bg-cyan-300/20 px-3 py-1 text-xs font-black text-cyan-200">Winning score {leader.score}</div></div></div>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"><StatCard label="Damage" value={Math.round(leader.total)} /><StatCard label="DPS" value={Math.round(leader.dps)} tone="purple" /><StatCard label="Duration" value={`${(leader.durationMs / 1000).toFixed(1)}s`} tone="yellow" /><StatCard label="Healing" value={Math.round(leader.selfHealing)} tone="red" /><StatCard label="Phys" value={`${physicalShare}%`} /><StatCard label="Magic" value={`${magicShare}%`} tone="purple" /></div>
            </div>

            <div className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-4 shadow-xl"><div className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-wider text-cyan-200"><Crown size={16} /> Intent Chips</div><div className="grid grid-cols-2 gap-2 md:grid-cols-5">{chips.map((chip) => <button key={chip} onClick={() => setIntent(chip)} className={`min-h-20 rounded-xl border p-3 text-left transition ${intent === chip ? "border-cyan-300 bg-cyan-300/15" : "border-slate-700 bg-slate-900/70 hover:border-slate-500"}`}><div className="font-black">{chip}</div><div className="mt-1 text-xs text-slate-400">{chip === "Burst" ? "Front-load" : chip === "DPS" ? "Sustain output" : chip === "Anti-Tank" ? "Pen + current HP" : chip === "Sustain" ? "Healing" : "Mixed"}</div></button>)}</div></div>

            <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950/75 shadow-xl"><table className="w-full text-left text-sm"><thead className="bg-slate-900/90 text-xs uppercase tracking-wider text-slate-500"><tr><th className="p-3">#</th><th className="p-3">Build</th><th className="p-3">Damage</th><th className="p-3">DPS</th><th className="p-3">Healing</th><th className="p-3">Score</th></tr></thead><tbody>{results.map((r, i) => <tr key={r.build.id} className="border-t border-slate-800"><td className="p-3 font-black text-violet-300">#{i + 1}</td><td className="p-3"><strong>{r.build.name}</strong><div className="text-xs text-slate-500">{r.build.tags}</div></td><td className="p-3">{Math.round(r.total)}</td><td className="p-3">{Math.round(r.dps)}</td><td className="p-3">{Math.round(r.selfHealing)}</td><td className="p-3 font-black text-cyan-200">{r.score}</td></tr>)}</tbody></table></div>

            <div className="grid gap-4 md:grid-cols-2"><div className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-4 shadow-xl"><h3 className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-wider text-cyan-200"><BarChart3 size={16} /> Source totals</h3><div className="space-y-3">{Object.entries(leader.sourceTotals).map(([label, value]) => <BarRow key={label} label={label} value={value} max={maxSource} />)}</div></div><div className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-4 shadow-xl"><h3 className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-wider text-cyan-200"><Zap size={16} /> Winning recommendation</h3><p className="text-sm text-slate-300">{leader.build.name} wins for <strong>{intent}</strong> against this target. {leader.killConfirmed ? "The script is lethal." : `It leaves ${Math.round(leader.targetHp)} HP.`}</p><div className="mt-3 rounded-xl border border-cyan-300/20 bg-cyan-300/10 p-3 text-xs text-cyan-100">Every source is mitigated by its own damage type before totals are scored.</div></div></div>
          </section>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-4 shadow-xl"><h3 className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-wider text-cyan-200"><Search size={16} /> Champion Selector</h3><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search champions..." className="mb-2 w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm outline-none focus:border-cyan-300" /><select value={championId} onChange={(e) => { const next = champions[e.target.value]; setChampionId(e.target.value); setCombo(next.defaultCombo); setBaseAd(next.baseAd); setBaseAp(next.baseAp); }} className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 font-bold outline-none focus:border-cyan-300">{championOptions.map(([id, champ]) => <option key={id} value={id}>{champ.icon} {champ.name} · {champ.role}</option>)}</select><div className="mt-3 grid grid-cols-2 gap-2"><label className="text-xs uppercase text-slate-500">Base AD<input type="number" value={baseAd} onChange={(e) => setBaseAd(clampNumber(e.target.value, 1, 999))} className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm text-slate-100 outline-none focus:border-cyan-300" /></label><label className="text-xs uppercase text-slate-500">Base AP<input type="number" value={baseAp} onChange={(e) => setBaseAp(clampNumber(e.target.value, 0, 999))} className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm text-slate-100 outline-none focus:border-cyan-300" /></label></div></div>

            <div className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-4 shadow-xl"><h3 className="mb-3 text-sm font-black uppercase tracking-wider text-cyan-200">Custom Items</h3><div className="space-y-2">{customItemIds.map((itemId, slotIndex) => <select key={slotIndex} value={itemId} onChange={(e) => setCustomItemIds((ids) => ids.map((id, index) => index === slotIndex ? e.target.value : id))} className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 font-bold outline-none focus:border-cyan-300">{Object.entries(itemCatalog).map(([id, item]) => <option key={id} value={id}>{item.icon} {item.name} · {item.tags}</option>)}</select>)}</div><div className="mt-2 text-xs text-slate-400">This selected trio is always included as build #1 candidate in the comparison.</div></div>

            <div className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-4 shadow-xl"><h3 className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-wider text-slate-400"><Target size={16} /> Target Model</h3><select value={targetPreset} onChange={(e) => { setTargetPreset(e.target.value); setTarget(targetPresets[e.target.value]); }} className="mb-3 w-full rounded-xl border border-slate-700 bg-slate-900 p-3 font-bold outline-none focus:border-cyan-300">{Object.keys(targetPresets).map((name) => <option key={name} value={name}>{name}</option>)}</select><div className="grid grid-cols-3 gap-2"><StatCard label="HP" value={safeTarget.hp} tone="red" /><StatCard label="Armor" value={safeTarget.armor} tone="yellow" /><StatCard label="MR" value={safeTarget.mr} /></div><div className="mt-4 space-y-4">{[["HP", "hp", 500, 7000], ["Armor", "armor", -50, 350], ["MR", "mr", -50, 350]].map(([label, key, min, max]) => <div key={key}><div className="mb-1 flex justify-between text-xs uppercase text-slate-400"><span>{label}</span><strong>{safeTarget[key]}</strong></div><input type="range" min={min} max={max} value={safeTarget[key]} onChange={(e) => { setTargetPreset("Custom"); setTarget((t) => ({ ...t, [key]: Number(e.target.value) })); }} className="w-full" /></div>)}</div></div>

            <div className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-4 shadow-xl"><h3 className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-wider text-cyan-200"><Swords size={16} /> Combo Script</h3><textarea value={combo} onChange={(e) => setCombo(e.target.value)} className="h-24 w-full rounded-xl border border-slate-700 bg-slate-900 p-3 font-mono text-sm text-cyan-100 outline-none focus:border-cyan-300" /><div className="mt-2 grid grid-cols-5 gap-2">{["AA", "Q", "W", "E", "R"].map((x) => <button key={x} title={champion.abilities[x].name} onClick={() => setCombo((c) => c.trim() ? `${c} > ${x}` : x)} className="rounded-lg border border-slate-700 bg-slate-900 py-2 text-sm font-black hover:border-cyan-300">{x}</button>)}</div><div className="mt-3 grid grid-cols-2 gap-2"><label className="text-xs uppercase text-slate-500">Hit Chance {hitChance}%<input type="range" min="0" max="100" value={hitChance} onChange={(e) => setHitChance(Number(e.target.value))} className="mt-2 w-full" /></label><label className="text-xs uppercase text-slate-500">Crit Model<select value={critMode} onChange={(e) => setCritMode(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 p-3 font-bold outline-none focus:border-cyan-300"><option value="expected">Expected</option><option value="none">No crits</option><option value="guaranteed">Guaranteed</option></select></label></div><button onClick={() => { const jinx = champions.Jinx; setChampionId("Jinx"); setCombo(jinx.defaultCombo); setTarget(targetPresets.Squishy); setTargetPreset("Squishy"); setBaseAd(jinx.baseAd); setBaseAp(jinx.baseAp); setHitChance(100); setCritMode("expected"); setCustomItemIds(["kraken", "bork", "ldr"]); }} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-4 py-3 font-black text-slate-950"><RotateCcw size={16} /> Reset lab</button></div>

            <div className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-4 shadow-xl"><h3 className="mb-3 text-sm font-black uppercase tracking-wider text-cyan-200">Damage Timeline</h3><div className="max-h-[420px] space-y-2 overflow-auto pr-1">{leader.timeline.map((event, index) => <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.02 }} key={`${event.time}-${index}`} className="rounded-xl border border-slate-800 bg-slate-900/70 p-3"><div className="flex justify-between"><strong>{event.command} · {event.name}</strong><span className="text-cyan-200">{event.finalDamage.toFixed(0)}</span></div><div className="mt-1 text-xs text-slate-500">{event.time}ms · raw {event.raw.toFixed(0)} · heal {event.healing.toFixed(0)} · {event.notes.join(" · ")}</div><PartBreakdown parts={event.parts} /></motion.div>)}</div></div>
          </aside>
        </div>
      </div>
    </div>
  );
}
