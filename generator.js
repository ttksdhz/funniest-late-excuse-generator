// funniest-late-excuse-generator
// A small deterministic generator of one-line excuses for being late.
// Every line it produces is a single line of at most 200 characters.
//
// The generator is seeded: the same seed always yields the same line, so a
// favourite line can be reproduced exactly by naming its seed.
//
// SPDX-License-Identifier: MIT

// mulberry32: a tiny, fast, deterministic PRNG. Given the same 32-bit seed
// it always produces the same stream of numbers.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

// --- Word banks -----------------------------------------------------------
// Concrete details and absurd elements, kept deadpan: the joke is that the
// excuse is delivered as if it were perfectly reasonable.

const DEVICES = [
  "smartwatch alarm",
  "phone alarm",
  "kitchen timer",
  "car dashboard",
  "laptop",
  "doorbell camera",
  "coffee machine",
  "thermostat",
];

const VERBS = [
  "commandeered",
  "hijacked",
  "seized",
  "borrowed",
  "reprogrammed",
  "held hostage",
  "occupied",
  "confiscated",
];

const CULPRITS = [
  "raccoon",
  "pigeon",
  "squirrel",
  "goose",
  "neighbour's cat",
  "delivery drone",
  "very confident toddler",
  "escaped zoo penguin",
];

const DEMANDS = [
  "a tutorial on how to set daylight saving",
  "a crash course in time zones",
  "an explanation of snooze buttons",
  "a refund for last Tuesday",
  "directions to the nearest pond",
  "a written apology from my calendar",
  "a live demonstration of the snooze feature",
  "help resetting its own password",
];

const OBSTACLES = [
  "my front door refused to open until I solved its riddle",
  "the elevator filed a formal complaint about my floor",
  "my shoelaces unionised and went on strike",
  "a goose set up a toll booth on my driveway",
  "my GPS insisted I live in a different postcode now",
  "the bus driver needed a character reference first",
  "my keys staged a disappearing act in the fridge",
  "traffic was rerouted through a medieval reenactment",
];

const WITNESSES = [
  "the postman",
  "my neighbour",
  "a passing tour group",
  "the building manager",
  "three ducks",
  "my own reflection",
];

// --- Templates ------------------------------------------------------------
// Each template is a function of (rng) returning one line. Templates 0-2
// build the excuse from the word banks; template 3 is a fixed obstacle line.

const TEMPLATES = [
  (rng) =>
    `Sorry I'm late, my ${pick(rng, DEVICES)} was ${pick(rng, VERBS)} by a ${pick(rng, CULPRITS)} demanding ${pick(rng, DEMANDS)}.`,
  (rng) =>
    `Sorry I'm late, ${pick(rng, OBSTACLES)}, and ${pick(rng, WITNESSES)} can confirm it.`,
  (rng) =>
    `Sorry I'm late, a ${pick(rng, CULPRITS)} ${pick(rng, VERBS)} my ${pick(rng, DEVICES)} and now it only speaks in riddles.`,
  (rng) =>
    `Sorry I'm late, ${pick(rng, OBSTACLES)}.`,
];

// The seed whose line is the submitted entry. Found by scanning seeds for
// the template-0 combination that produces the chosen line exactly:
//   generateLine(36861) === SUBMISSION_LINE  (verified, 117 characters)
export const CHOSEN_SEED = 36861;

export const SUBMISSION_LINE =
  "Sorry I'm late, my smartwatch alarm was commandeered by a raccoon demanding a tutorial on how to set daylight saving.";

// Generate one excuse line for a given integer seed. Deterministic: the
// same seed always returns the same line. Every line is one line of text
// and at most 200 characters long.
export function generateLine(seed) {
  const rng = mulberry32(seed);
  const template = pick(rng, TEMPLATES);
  let line = template(rng);
  // Safety net: never emit more than one line or more than 200 characters.
  line = line.replace(/[\r\n]+/g, " ").trim();
  if (line.length > 200) line = line.slice(0, 197).trimEnd() + "...";
  return line;
}

// Validate a generated line against the competition gate: UTF-8 text of
// 1 to 200 characters, not only whitespace, on a single line.
export function isValidLine(line) {
  return (
    typeof line === "string" &&
    line.length >= 1 &&
    line.length <= 200 &&
    line.trim().length > 0 &&
    !/[\r\n]/.test(line)
  );
}

// --- CLI ------------------------------------------------------------------
//   node generator.js            -> print the chosen submission line
//   node generator.js <seed>     -> print the line for that seed
//   node generator.js --batch [n] -> print n candidate lines (default 10)
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args[0] === "--batch") {
    const count = Number.parseInt(args[1] ?? "10", 10) || 10;
    for (let i = 0; i < count; i += 1) {
      const line = generateLine(i);
      console.log(`[${i}] (${line.length} chars) ${line}`);
    }
  } else {
    const seed = args[0] === undefined ? CHOSEN_SEED : Number.parseInt(args[0], 10);
    const line = generateLine(seed);
    console.log(line);
    if (!isValidLine(line)) {
      console.error("error: generated line fails the 1-200 character gate");
      process.exit(1);
    }
  }
}
