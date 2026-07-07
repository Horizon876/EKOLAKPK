import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const csvPath = path.resolve(
  __dirname,
  "../../.cursor/projects/d-ekolakpk/agent-tools/d067a259-4ab7-402a-9381-b82cb8f06238.txt",
);

// Fallback: copy CSV into repo if agent-tools path missing
const localCsv = path.resolve(__dirname, "../src/data/ral-classic.csv");
const sourcePath = fs.existsSync(csvPath) ? csvPath : localCsv;

const csv = fs.readFileSync(sourcePath, "utf8");

/** Official Polish auxiliary RAL Classic names (RAL K1/K7 nomenclature). */
const polishNames = {
  "Green beige": "Zielony beżowy",
  Beige: "Beżowy",
  "Sand yellow": "Żółty piaskowy",
  "Signal yellow": "Żółty sygnałowy",
  "Golden yellow": "Żółty złoty",
  "Honey yellow": "Żółty miodowy",
  "Maize yellow": "Żółty kukurydziany",
  "Daffodil yellow": "Żółty narcyzowy",
  "Brown beige": "Brązowobeżowy",
  "Lemon yellow": "Żółty cytrynowy",
  "Oyster white": "Biały perłowy",
  Ivory: "Kość słoniowa",
  "Light ivory": "Jasna kość słoniowa",
  "Sulfur yellow": "Żółty siarkowy",
  "Saffron yellow": "Żółty szafranowy",
  "Zinc yellow": "Żółty cynkowy",
  "Grey beige": "Szarobeżowy",
  "Olive yellow": "Żółtooliwkowy",
  "Colza yellow": "Żółty rzepakowy",
  "Traffic yellow": "Żółty drogowy",
  "Ochre yellow": "Żółty ochrowy",
  "Luminous yellow": "Żółty świecący",
  Curry: "Żółty curry",
  "Melon yellow": "Żółty melonowy",
  "Broom yellow": "Żółty miotłowy",
  "Dahlia yellow": "Żółty dalii",
  "Pastel yellow": "Żółty pastelowy",
  "Pearl beige": "Beżowy perłowy",
  "Pearl gold": "Złoty perłowy",
  "Sun yellow": "Żółty słoneczny",
  "Yellow orange": "Pomarańczowożółty",
  "Red orange": "Czerwono-pomarańczowy",
  Vermilion: "Cynober",
  "Pastel orange": "Pomarańczowy pastelowy",
  "Pure orange": "Pomarańczowy czysty",
  "Luminous orange": "Pomarańczowy świecący",
  "Luminous bright orange": "Jasny pomarańczowy świecący",
  "Bright red orange": "Jasny czerwono-pomarańczowy",
  "Traffic orange": "Pomarańczowy drogowy",
  "Signal orange": "Pomarańczowy sygnałowy",
  "Deep orange": "Pomarańczowy głęboki",
  "Salmon orange": "Łososiowy pomarańczowy",
  "Pearl orange": "Pomarańczowy perłowy",
  "Flame red": "Czerwień ognista",
  "Signal red": "Czerwień sygnałowa",
  "Carmine red": "Czerwień karminowa",
  "Ruby red": "Czerwień rubinowa",
  "Purple red": "Czerwień purpurowa",
  "Wine red": "Czerwień winna",
  "Black red": "Czerwień czarna",
  "Oxide red": "Czerwień tlenkowa",
  "Brown red": "Czerwień brązowa",
  "Beige red": "Czerwień beżowa",
  "Tomato red": "Czerwień pomidorowa",
  "Antique pink": "Róż antyczny",
  "Light pink": "Róż jasny",
  "Coral red": "Czerwień koralowa",
  Rose: "Różowy",
  "Strawberry red": "Czerwień truskawkowa",
  "Traffic red": "Czerwień drogowa",
  "Salmon pink": "Łososiowy róż",
  "Luminous red": "Czerwień świecąca",
  "Luminous bright red": "Jasna czerwień świecąca",
  "Raspberry red": "Czerwień malinowa",
  "Pure red": "Czerwień czysta",
  "Orient red": "Czerwień orientalna",
  "Pearl ruby red": "Rubinowy czerwony perłowy",
  "Pearl pink": "Różowy perłowy",
  "Red lilac": "Liliowy czerwony",
  "Red violet": "Fioletowo-czerwony",
  "Heather violet": "Fiolet wrzosowy",
  "Claret violet": "Fiolet bordowy",
  "Blue lilac": "Liliowy niebieski",
  "Traffic purple": "Purpurowy drogowy",
  "Purple violet": "Fiolet purpurowy",
  "Signal violet": "Fiolet sygnałowy",
  "Pastel violet": "Fiolet pastelowy",
  Telemagenta: "Telemagenta",
  "Pearl violet": "Fioletowy perłowy",
  "Pearl blackberry": "Jeżyna perłowa",
  "Violet blue": "Niebieski fioletowy",
  "Green blue": "Niebieski zielony",
  "Ultramarine blue": "Niebieski ultramarynowy",
  "Sapphire blue": "Niebieski szafirowy",
  "Black blue": "Niebieski czarny",
  "Signal blue": "Niebieski sygnałowy",
  "Brilliant blue": "Niebieski błyszczący",
  "Brillant blue": "Niebieski błyszczący",
  "Grey blue": "Niebieski szary",
  "Azure blue": "Niebieski lazurowy",
  "Gentian blue": "Niebieski gencjanowy",
  "Steel blue": "Niebieski stalowy",
  "Light blue": "Niebieski jasny",
  "Cobalt blue": "Niebieski kobaltowy",
  "Pigeon blue": "Niebieski gołębi",
  "Sky blue": "Niebieski nieba",
  "Traffic blue": "Niebieski drogowy",
  "Turquoise blue": "Niebieski turkusowy",
  "Capri blue": "Niebieski capri",
  "Ocean blue": "Niebieski oceaniczny",
  "Water blue": "Niebieski wodny",
  "Night blue": "Niebieski nocny",
  "Distant blue": "Niebieski odległy",
  "Pastel blue": "Niebieski pastelowy",
  "Pearl gentian blue": "Gencjanowy niebieski perłowy",
  "Pearl night blue": "Nocny niebieski perłowy",
  "Patina green": "Zielony patynowy",
  "Emerald green": "Zielony szmaragdowy",
  "Leaf green": "Zielony liściasty",
  "Olive green": "Zielony oliwkowy",
  "Blue green": "Zielony niebieski",
  "Moss green": "Zielony mchu",
  "Grey olive": "Oliwka szara",
  "Bottle green": "Zielony butelkowy",
  "Brown green": "Zielony brązowy",
  "Fir green": "Zielony jodłowy",
  "Grass green": "Zielony trawiasty",
  "Reseda green": "Zielony reseda",
  "Black green": "Zielony czarny",
  "Reed green": "Zielony trzcinowy",
  "Yellow olive": "Oliwka żółta",
  "Black olive": "Oliwka czarna",
  "Turquoise green": "Zielony turkusowy",
  "May green": "Zielony majowy",
  "Yellow green": "Zielony żółty",
  "Pastel green": "Zielony pastelowy",
  "Chrome green": "Zielony chromowy",
  "Pale green": "Zielony blady",
  "Olive drab": "Oliwka matowa",
  "Traffic green": "Zielony drogowy",
  "Fern green": "Zielony paprociowy",
  "Opal green": "Zielony opalowy",
  "Light green": "Zielony jasny",
  "Pine green": "Zielony sosnowy",
  "Mint green": "Zielony miętowy",
  "Signal green": "Zielony sygnałowy",
  "Mint turquoise": "Turkus miętowy",
  "Pastel turquoise": "Turkus pastelowy",
  "Pearl green": "Zielony perłowy",
  "Pearl opal green": "Opalowy zielony perłowy",
  "Pure green": "Zielony czysty",
  "Luminous green": "Zielony świecący",
  "Squirrel grey": "Szary wiewiórczy",
  "Silver grey": "Szary srebrny",
  "Olive grey": "Szary oliwkowy",
  "Moss grey": "Szary mchowy",
  "Signal grey": "Szary sygnałowy",
  "Mouse grey": "Szary myszy",
  "Beige grey": "Szary beżowy",
  "Khaki grey": "Szary khaki",
  "Green grey": "Szary zielony",
  "Tarpaulin grey": "Szary plandekowy",
  "Iron grey": "Szary żelazny",
  "Basalt grey": "Szary bazaltowy",
  "Brown grey": "Szary brązowy",
  "Slate grey": "Szary łupkowy",
  "Anthracite grey": "Szary antracytowy",
  "Black grey": "Szary czarny",
  "Umbra grey": "Szary umbra",
  "Concrete grey": "Szary betonowy",
  "Graphite grey": "Szary grafitowy",
  "Granite grey": "Szary granitowy",
  "Stone grey": "Szary kamienny",
  "Blue grey": "Szary niebieski",
  "Pebble grey": "Szary żwirowy",
  "Cement grey": "Szary cementowy",
  "Yellow grey": "Szary żółty",
  "Light grey": "Szary jasny",
  "Platinum grey": "Szary platynowy",
  "Dusty grey": "Szary pyłowy",
  "Agate grey": "Szary agatowy",
  "Quartz grey": "Szary kwarcowy",
  "Window grey": "Szary okienny",
  "Traffic grey A": "Szary drogowy A",
  "Traffic grey B": "Szary drogowy B",
  "Silk grey": "Szary jedwabny",
  "Telegrey 1": "Tele szary 1",
  "Telegrey 2": "Tele szary 2",
  "Telegrey 4": "Tele szary 4",
  "Pearl mouse grey": "Myszy szary perłowy",
  "Green brown": "Brąz zielony",
  "Ochre brown": "Brąz ochrowy",
  "Signal brown": "Brąz sygnałowy",
  "Clay brown": "Brąz gliniany",
  "Copper brown": "Brąz miedziany",
  "Fawn brown": "Brąz jeleni",
  "Olive brown": "Brąz oliwkowy",
  "Nut brown": "Brąz orzechowy",
  "Red brown": "Brąz czerwony",
  "RAL orange": "Pomarańczowy RAL",
  "Fibrous green": "Zielony włóknisty",
  "Sepia brown": "Brąz sepia",
  "Chestnut brown": "Brąz kasztanowy",
  "Mahogany brown": "Brąz mahoniowy",
  "Chocolate brown": "Brąz czekoladowy",
  "Grey brown": "Brąz szary",
  "Black brown": "Brąz czarny",
  "Orange brown": "Brąz pomarańczowy",
  "Beige brown": "Brąz beżowy",
  "Pale brown": "Brąz blady",
  "Terra brown": "Brąz ziemisty",
  "Pearl copper": "Miedź perłowa",
  Cream: "Kremowy",
  "Grey white": "Biały szary",
  "Signal white": "Biały sygnałowy",
  "Signal black": "Czarny sygnałowy",
  "Jet black": "Czarny głęboki",
  "White aluminium": "Srebrny aluminiowy",
  "Grey aluminium": "Szary aluminiowy",
  "Pure white": "Biel czysta",
  "Graphite black": "Czarny grafitowy",
  "Cleanroom white": "Biały cleanroom",
  "Traffic white": "Biały drogowy",
  "Traffic black": "Czarny drogowy",
  "Papyrus white": "Biały papirusowy",
  "Pearl light grey": "Jasny szary perłowy",
  "Pearl dark grey": "Ciemny szary perłowy",
};

const groups = [
  { id: "1", prefix: "1", label: "Żółte", range: "1XXX" },
  { id: "2", prefix: "2", label: "Pomarańczowe", range: "2XXX" },
  { id: "3", prefix: "3", label: "Czerwone", range: "3XXX" },
  { id: "4", prefix: "4", label: "Fioletowe", range: "4XXX" },
  { id: "5", prefix: "5", label: "Niebieskie", range: "5XXX" },
  { id: "6", prefix: "6", label: "Zielone", range: "6XXX" },
  { id: "7", prefix: "7", label: "Szare", range: "7XXX" },
  { id: "8", prefix: "8", label: "Brązowe", range: "8XXX" },
  { id: "9", prefix: "9", label: "Białe i czarne", range: "9XXX" },
];

function parseCsvLine(line) {
  const match = line.match(/^RAL (\d+),([^,]+),([^,]+),/);
  if (!match) return null;

  const tail = line.slice(match[0].length);
  const fields = [];
  let current = "";
  let quoted = false;

  for (const char of tail) {
    if (char === '"') {
      quoted = !quoted;
      continue;
    }
    if (char === "," && !quoted) {
      fields.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  fields.push(current);

  const english = fields[2]?.trim();
  const german = fields[3]?.trim();
  const name = polishNames[english] ?? english;

  return {
    code: match[1],
    hex: match[3].toUpperCase(),
    name,
    nameEn: english,
    group: match[1][0],
  };
}

const colors = csv
  .trim()
  .split("\n")
  .slice(1)
  .map(parseCsvLine)
  .filter(Boolean);

const missing = colors.filter((c) => !polishNames[c.nameEn]).map((c) => c.nameEn);
if (missing.length) {
  console.warn("Missing Polish names:", [...new Set(missing)]);
}

const groupSummaries = groups.map((group) => {
  const groupColors = colors.filter((c) => c.group === group.prefix);
  return {
    ...group,
    count: groupColors.length,
    previewHex: groupColors.slice(0, 4).map((c) => c.hex),
  };
});

const outDir = path.resolve(__dirname, "../src/data");
fs.mkdirSync(outDir, { recursive: true });

fs.copyFileSync(sourcePath, path.join(outDir, "ral-classic.csv"));

const output = `// Generated by scripts/generate-ral-data.mjs — do not edit manually.
// Source: official RAL Classic table (216 colors).

export type RalClassicColor = {
  code: string;
  name: string;
  nameEn: string;
  hex: string;
  group: string;
};

export type RalColorGroup = {
  id: string;
  prefix: string;
  label: string;
  range: string;
  count: number;
  previewHex: string[];
};

export const ralColorGroups: RalColorGroup[] = ${JSON.stringify(groupSummaries, null, 2)};

export const ralClassicCatalog: RalClassicColor[] = ${JSON.stringify(colors, null, 2)};
`;

fs.writeFileSync(path.join(outDir, "ralClassic.ts"), output);
console.log(`Generated ${colors.length} colors in ${groupSummaries.length} groups.`);
