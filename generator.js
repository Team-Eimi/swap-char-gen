"use strict";

import { generateLoveInterest, loveInterestSources } from "./love-interest.mjs";

const generators = {
  arina: {
    name: [
      "Starts with an A",
      "elegant",
      "means something tragic",
      "no name (numbers, nameless, day of the week, etc)",
    ],
    personality: [
      "sweet",
      "pure good",
      "selfless",
      "genius",
      "creative",
      "seductive",
      "pathetic",
      "charismatic",
      "intelligent",
      "friendly",
      "shy",
      "peaceful",
      "yandere",
      "loving",
    ],
    appearance: ["beautiful", "gorgeous", "cute", "ethereal"],
    bodyTypes: {
      female: ["thin with no curves", "sex doll"],
      male: ["sleek sexy male", "twink", "dorito stronk"],
    },
    traits: [
      "small nose",
      "flat nose",
      "big eyes",
      "droopy eyes",
      "long lashes",
      "lotus lips",
      "parted lips",
      "full lips",
      "long hair",
      "very curly hair",
      "hime cut",
      "strange hair color",
      "strange eye color",
      "black hair"
    ],
    species: ["God", "altered human", "coveted inhuman", "human"],
    heights: {
      male: ["5'6", "5'9", "5'10", "5'11", "6'3"],
      female: ["4'10", "4'11", "5'0", "5'1"],
    },
    motif: [
      "ice",
      "princess",
      "snow",
      "pink",
      "small person big gun",
      "tragic blond",
      "12 year old genius",
      "flower",
      "prey animal",
    ],
    circumstance: [
      "someone important wants to kill them",
      "abused and obsessed over by a lover",
      "abusive family",
      "extreme power at a cost",
      "tortured",
      "has a destiny too big for them to shoulder",
      "coveted",
    ],
    want: ["Peace", "to escape", "to save the world", "a boyfriend"],
    profession: ["political", "doctor", "student", "dancer"],
    ability: [
      "prophecy",
      "buffing a partner",
      "creation",
      "explosives",
      "medicine",
      "forensics/criminology",
      "insight",
      "gun",
      "whip",
      "alchemy",
      "AGI based animal form",
      "intimidation",
      "sword",
      "research",
      "bad at everything but ONE thing",
      "politics",
      "perfect memory",
      "special blood",
      "shortsword",
      "emotion manipulation",
    ],
    bad: [
      "Blind",
      "weak",
      "trapped",
      "something evil is within and wants to be free",
      "addiction",
    ],
    songs: [
      "Hozier",
      "Amira Elfeky",
      "Ariana Grande",
      "VOILA",
      "Jaymes Young",
      "Jonah Kagen",
      "Sarah Cothran",
      "Ursine Vulpine",
      "Chris Grey",
      "Palaye Royale",
    ],
    stats: [
      "High CHA and AGI low CON",
      "High INT MAG low STR",
      "High CHA INT low else",
      "High STR low CHA",
      "well rounded",
    ],
    relationships: [
      "childhood friend who is in love with them",
      "shitty parents",
      "orphaned",
      "fleeting friend",
    ],
    sexuality: [
      { text: "asexual/aro", weight: 10},
      { text: "gay", weight: 30},
      { text: "haven't thought abt it", weight: 30}
    ]
  },
  sam: {
    name: ["Short and masculine", "odd and meaningful", "latin"],
    personality: [
      "obsessive",
      "pathetic",
      "pure good",
      "neutral",
      "isolated",
      "knightly",
      "himbo",
      "doting",
      "paranoid",
      "sassy",
      "protective",
      "depressed",
      "pacifist",
      "kuudere",
      "aloof",
      "intelligent",
      "curious",
    ],
    appearance: ["monstrous", "handsome and sleek", "huge and chisled"],
    bodyTypes: {
      all: ["very muscular", "muscular but sleek", "thin"],
    },
    traits: [
      "long face",
      "sharp eyes",
      "inhuman eyes",
      "inhuman skin color",
      "dark hair light skin",
      "long long hair",
      "dark blue hair"
    ],
    species: ["Mythical beast", "dragon", "human", "demonic", "rarest race"],
    heights: {
      female: ["5'0", "5'1", "5'10"],
      male: ["5'9", "6'1", "6'2", "6'3", "6'4", "6'5", "6'6"],
    },
    motif: [
      "tragic knight",
      "water",
      "blue",
      "ice",
      "white",
      "dragon",
      "underworld",
      "gold",
      "praise kink",
      "family ties they don't want",
    ],
    circumstance: [
      "Master of an important organization",
      "soulmate but there's something in the way",
      "bound to protect someone",
    ],
    want: [
      "to protect and serve",
      "to grow stronger",
      "to dedicate themself to something/one",
    ],
    profession: ["assassin", "knight", "prince", "healer"],
    ability: [
      "Sword",
      "healing",
      "stealth",
      "investigation",
      "blood magic",
      "perception",
      "sleight of hand",
      "dodge",
      "protection",
      "worship",
      "specific science/knowledge",
      "martial arts",
      "drawing/painting",
      "perception",
      "daggers",
      "intimidation",
      "time magic",
      "teleportation",
    ],
    bad: [
      "servitude",
      "fantasy discrimination",
      "slave to instinct",
      "solitude",
      "criminal",
    ],
    songs: [
      "Blindlove",
      "Sleep Token",
      "Crywolf",
      "Saint Mesa",
      "STARSET",
      "Sleep Theory",
      "Awaken I Am",
      "Dayseeker",
    ],
    stats: [
      "high STR AGI low INT CHA",
      "high AGI INT low STR",
      "High INT CHA low STR",
      "High DEX INT low CHA STR",
      "High DEX CON CHA low STR",
      "high STR MAG low CON",
      "high STR INT low AGI",
    ],
    relationships: [
      "Sibling",
      "parents with upright legacy and dark secret",
      "no friends",
    ],
    sexuality: [
      { text: "whatever the sexuality the one they adore is", weight: 50 },
      { text: "gay", weight: 30 },
      { text: "pussy enjoyer", weight: 30}
    ],
  },
  gabriela: {
    name: [
      "Normal name",
      "goth victorian name",
      "oddly hispanic name",
      "oddly japanese name",
    ],
    personality: [
      "sociopath",
      "psychopath",
      "sadistic",
      "clingy",
      "dramatic",
      "fixated",
      "himbo",
      "idiot",
      "attention-whore",
      "instigator",
      "power-hungry",
      "animalistic",
      "perverted",
      "beastial",
      "filial",
      "violent",
      "obsessive",
    ],
    appearance: ["good-looking", "absolute unit"],
    bodyTypes: {
      female: ["very very curvy w thick thighs"],
      male: ["fuckin huge", "thin twink"],
    },
    traits: [
      "crimson hair",
      "curly short hair",
      "big brown eyes",
      "tall dark and handsome",
      "pathetic",
      "droopy",
    ],
    species: ["human", "animal-human"],
    heights: {
      male: ["5'4", "5'5", "6'0", "6'1"],
      female: ["5'3", "5'4", "5'5"],
    },
    motif: [
      "dark",
      "black",
      "death",
      "prettyboy",
      "crimson",
      "bird",
      "predator",
    ],
    circumstance: [
      "just some guy",
      "mafia heir",
      "prince",
      "bird",
      "very rich",
      "loving family",
      "ruined everything",
      "legacy",
    ],
    want: ["Money", "power", "love", "attention", "friends"],
    profession: ["slave", "warrior", "lackey", "bard"],
    ability: [
      "manipulate death",
      "evil weapon",
      "darkness/shadow magic",
      "luck abilities",
      "homemaker skills (cleaning, cooking)",
      "music/performance",
      "animalism",
      "insight",
      "brawl",
      "fame",
      "perception",
      "scythe",
      "torture",
      "intimidation",
    ],
    bad: [
      "utterly normal (no special magic or abilities)",
      "mental illness",
      "mental disorder",
    ],
    songs: [
      "Dayseeker",
      "Rachmaninov",
      "Gang of Youths",
      "Daughtry",
      "MISSIO",
      "Paris Paloma",
      "Maneskin",
      "Lady Gaga",
    ],
    stats: [
      "High CHA MAG low CON",
      "high STR CON low INT",
      "High DEX CHA low INT STR",
      "High STR CON CHA low DEX",
      "High CHA low everything else",
      "high STR DEX low INT",
      "high CHA INT low CON/SIZ",
    ],
    relationships: [
      "happy family",
      "lover",
      "best friend",
      "partner in crime",
      "unrequited childhood love",
    ],
    sexuality: [
      { text: "man lover", weight: 30 },
      { text: "bisexual", weight: 20 },
      { text: "desperate, will take anything", weight: 20 }
    ]
  },
};

function pick(options) {
  return options[Math.floor(Math.random() * options.length)];
}

function pickWeighted(options) {
  if (!options?.length) {
    return "not specified";
  }

  const totalWeight = options.reduce((total, option) => total + option.weight, 0);
  if (totalWeight <= 0) {
    throw new Error("Weighted options must have a positive total weight.");
  }

  let roll = Math.random() * totalWeight;
  for (const option of options) {
    roll -= option.weight;
    if (roll < 0) {
      return option.text;
    }
  }

  return options.at(-1).text;
}

function pickTwo(options) {
  const firstIndex = Math.floor(Math.random() * options.length);
  const secondIndex = Math.floor(Math.random() * (options.length - 1));
  return [
    options[firstIndex],
    options[secondIndex >= firstIndex ? secondIndex + 1 : secondIndex],
  ];
}

function pickFive(options) {
  if (new Set(options).size < 5) {
    throw new Error("At least five distinct special abilities are required.");
  }
  let remaining = [...options];
  const selected = [];
  while (selected.length < 5) {
    const ability = pick(remaining);
    selected.push(ability);
    remaining = remaining.filter((option) => option !== ability);
  }
  return selected;
}

function generateCharacter(id) {
  const generator = generators[id];
  const gender =
    id === "sam"
      ? Math.random() < 0.1
        ? "female"
        : "male"
      : pick(["male", "female"]);
  return [
    ["Name", pick(generator.name)],
    ["Personality", pickTwo(generator.personality).join(", ")],
    ["Appearance", pick(generator.appearance)],
    [
      "Body type",
      pick(generator.bodyTypes.all ?? generator.bodyTypes[gender]),
    ],
    ["Specific traits", pick(generator.traits)],
    ["Species", pick(generator.species)],
    ["Gender", gender],
    ["Height", pick(generator.heights[gender])],
    ["Motif", pickTwo(generator.motif).join(", ")],
    ["Circumstance", pick(generator.circumstance)],
    ["What they want", pick(generator.want)],
    ["Profession", pick(generator.profession)],
    ["Special abilities (pick 2 of the 5)", pickFive(generator.ability)],
    ["Something bad", pick(generator.bad)],
    ["Songs", pick(generator.songs)],
    ["Stats", pick(generator.stats)],
    ["Relationships", pick(generator.relationships)],
    ["Sexuality", pickWeighted(generator.sexuality)],
  ];
}

const selector = document.querySelector("#generator");
const results = document.querySelector("#results");
const legend = document.querySelector("#source-legend");

function render() {
  const loveInterest = selector.value === "love-interest";
  document.body.dataset.theme = selector.value;
  document.querySelector("#result-title").textContent = selector.selectedOptions[0].textContent;
  legend.hidden = !loveInterest;
  const generated = loveInterest ? generateLoveInterest() : generateCharacter(selector.value);
  const usedSources = new Set();
  const usedSourceCounts = new Map();
  const rows = generated.map(([label, value]) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    if (Array.isArray(value)) {
      const list = document.createElement("ul");
      for (const entry of value) {
        const item = document.createElement("li");
        if (typeof entry === "string") {
          item.textContent = entry;
        } else {
          const source = loveInterestSources[entry.source];
          const text = document.createElement("span");
          text.textContent = entry.text;
          text.style.color = source.color;
          text.setAttribute("aria-label", `${entry.text} (${source.label})`);
          usedSources.add(entry.source);
          usedSourceCounts.set(entry.source, (usedSourceCounts.get(entry.source) ?? 0) + 1);
          item.append(text);
        }
        list.append(item);
      }
      description.append(list);
    } else {
      description.textContent = value;
    }
    row.append(term, description);
    return row;
  });
  results.replaceChildren(...rows);
  const key = Object.entries(loveInterestSources)
    .filter(([id]) => usedSources.has(id))
    .map(([, source]) => {
      const item = document.createElement("span");
      const swatch = document.createElement("span");
      swatch.className = "source-swatch";
      swatch.style.backgroundColor = source.color;
      item.append(swatch, source.label);
      return item;
    });
  legend.replaceChildren(...key);
  document.body.dataset.danteOverlay =
    loveInterest && (usedSourceCounts.get("dante") ?? 0) >= 5 ? "true" : "false";
}

document.querySelector("#generate").addEventListener("click", () => render());
selector.addEventListener("change", () => render());
