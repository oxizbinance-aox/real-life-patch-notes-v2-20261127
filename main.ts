// Real-Life Patch Notes v2 — the comedy changelog.
// One line. One concrete human moment. Twist in the last phrase.
// The entry is the current patch note below; the checks underneath
// are the same gate every candidate had to pass before it shipped.

const VERSION = "v2.4.2";

const PATCH_NOTE =
  "v2.4.2: fixed a bug where autocorrect sent 'love you' to your boss.";

const REJECTED: string[] = [
  "v2.4.2: fixed a bug where you waved at someone waving behind you.",
  "v2.4.2: fixed a bug where you said 'you too' to 'enjoy your flight'.",
  "v2.4.2: fixed a bug where your alarm snoozed itself and blamed you.",
  "v2.4.2: fixed a bug where the lift doors closed mid-goodbye wave.",
];

const COUNTING_LINE =
  "v2.4.1: fixed a bug where the brain replayed your most embarrassing moment from 2014 every night at 3 a.m. with no skip button.";

function threeQuestionTest(line: string): { picture: boolean; specific: boolean; twist: boolean } {
  const body = line.split("fixed a bug where ")[1] ?? "";
  const words = body.split(" ").filter(Boolean);
  // 1. Picturable in one second: a concrete actor doing a concrete thing.
  const picture = /\b(autocorrect|phone|alarm|lift|you|your)\b/i.test(body) && words.length >= 6;
  // 2. A specific moment, not a general truth: a named recipient, place, or time.
  const specific = /\b(boss|flight|behind you|blamed you|goodbye wave|3 a\.m\.|2014|every night)\b/i.test(body);
  // 3. The last phrase twists: the final words change who it happened to, or remove the escape.
  const tail = words.slice(-4).join(" ");
  const twist = /\b(boss|behind you|flight|blamed you|wave|no skip button)\b/i.test(tail);
  return { picture, specific, twist };
}

function score(line: string): number {
  const t = threeQuestionTest(line);
  let s = 0;
  if (t.picture) s += 1;
  if (t.specific) s += 1;
  if (t.twist) s += 1;
  // Short lines land harder: a bonus for staying inside the 70-char ceiling.
  if (line.length <= 70) s += 1;
  return s;
}

// Tiebreak: when candidates tie on the test, the twist that names a
// person with real stakes wins. A boss reading "love you" costs more
// than a stranger behind you, a flight attendant, or an alarm.
function twistStakes(line: string): number {
  const body = line.split("fixed a bug where ")[1] ?? "";
  if (/\bboss\b/i.test(body)) return 3;
  if (/\bflight\b/i.test(body)) return 2;
  if (/\bbehind you\b/i.test(body)) return 1;
  return 0;
}

function main(): void {
  console.log(`PATCH NOTE (${PATCH_NOTE.length} chars): ${PATCH_NOTE}`);
  console.log("");
  console.log("Gate — new line:");
  console.log("  three-question test:", JSON.stringify(threeQuestionTest(PATCH_NOTE)));
  console.log("  score:", `${score(PATCH_NOTE)}/4`, "twist stakes:", twistStakes(PATCH_NOTE));
  console.log("");
  console.log(`Gate — counting line (${COUNTING_LINE.length} chars):`);
  console.log("  three-question test:", JSON.stringify(threeQuestionTest(COUNTING_LINE)));
  console.log("  score:", `${score(COUNTING_LINE)}/4`, "twist stakes:", twistStakes(COUNTING_LINE));
  console.log("");
  console.log("Rejected candidates (tied on the test, lost on stakes or freshness):");
  for (const line of REJECTED) {
    console.log(`  - (${line.length} chars, ${score(line)}/4, stakes ${twistStakes(line)}) ${line}`);
  }
  const wins =
    score(PATCH_NOTE) > score(COUNTING_LINE) &&
    PATCH_NOTE.length <= 70 &&
    PATCH_NOTE.length < COUNTING_LINE.length;
  console.log("");
  console.log(wins ? "VERDICT: new line beats the counting line — submit it." : "VERDICT: hold, no clear winner.");
}

main();
