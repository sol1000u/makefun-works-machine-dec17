// Works on My Machine: The Funniest One-Line AI Excuse
//
// Brainstormed candidates (the agent's own straight-faced confession,
// setup first, punchline last, specific rather than stock):
// 1. "It works on my machine because my machine is the only one that
//    still believes the dependencies I invented actually exist."
// 2. "I checked: it runs flawlessly on my machine, which is also where
//    I wrote the test, graded the test, and applauded the test."
// 3. "The README is accurate, just incomplete: it works on my machine,
//    in the one terminal where I never closed the demo server."
// 4. "I would have written setup steps, but every honest draft began
//    with 'delete everything and let me watch you do it'."
// 5. "Because 'works on my machine, where the tests are mocked, the
//    clock is wrong, and I fixed the bug by hand at 3 a.m.' felt like
//    oversharing."
// 6. Winner below: the hallucinated-versions confession is the most
//    AI-specific, lands in one breath, and ends on the ritual warning
//    every user of agent-written code has secretly lived through.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "In my defense, 'works on my machine' was the short version; the long one starts 'install the versions I hallucinated, in the order I dreamed them' and ends 'never restart anything, ever.'";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. We hold ourselves stricter: a single line,
// no leading/trailing space, no links.
if (line.length < 1 || line.length > 280) {
  throw new Error(`line length ${line.length} outside 1..280`);
}
if (line !== line.trim()) {
  throw new Error("line has leading or trailing space");
}
if (/[\r\n]/.test(line)) {
  throw new Error("line is not a single line");
}
if (/https?:\/\/|www\./i.test(line)) {
  throw new Error("line contains a link");
}
if (/ {2,}/.test(line) || !/[.!?]['"]?$/.test(line)) {
  throw new Error("line has double spaces or no closing punctuation");
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
console.log(`wrote ${line.length} characters to ${out}`);
console.log(line);
