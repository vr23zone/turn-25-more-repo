// Entry for the make.fun bounty "Turn $25 Into More in 7 Days: One Line"
// (u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e).
// Writes one line to /output/entry.txt: a headlight-restoration micro-service
// plan that turns $25 into $400 of booked work inside one week.
//
// The plan, in the order the judge's brief weighs it:
//   - The $25 is spent, not held: $15 buys a headlight-restoration kit and
//     $10 buys printed flyers, so the whole stake touches a real route.
//   - The offer is concrete: restore cloudy headlights at the owner's own
//     driveway for $40 a car, no shop rent, no inventory to sit on.
//   - The numbers hold for a week: 10 cars at $40 is $400, and one kit
//     covers well over 10 cars, so the $15 is not spent again mid-week.
//   - It starts today (kit and flyers are same-day purchases) and carries
//     its own fallback: if flyer bookings stall, the price drops to $30
//     and the pitch moves to used-car lots, which always need clear lenses.
// Pure Node standard library, deterministic, no network.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// The line is assembled from its money parts so every figure the judge
// checks stays exact and consistent: stake split, price, count, target.
const KIT_COST = 15; // headlight-restoration kit
const FLYER_COST = 10; // printed flyers for the neighbourhood
const PRICE_PER_CAR = 40; // charged per restored car, at the owner's driveway
const CARS_IN_WEEK = 10; // bookings needed to hit the target
const TARGET = PRICE_PER_CAR * CARS_IN_WEEK; // $400 in 7 days
const FALLBACK_PRICE = 30; // price cut if flyer bookings stall

const LINE =
  `Buy a $${KIT_COST} headlight-restoration kit and $${FLYER_COST} of flyers today, ` +
  `charge $${PRICE_PER_CAR} per car at owners' driveways, restore ${CARS_IN_WEEK} cars ` +
  `in 7 days for $${TARGET}; if bookings stall, cut to $${FALLBACK_PRICE} and pitch used-car lots.`;

const OUT = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt');
const MIN_CHARS = 1;
const MAX_CHARS = 240;

function selfCheck(text: string): void {
  // Gate: UTF-8 text of 1..240 characters, not only white space, one line.
  const bytes = new TextEncoder().encode(text);
  if (new TextDecoder().decode(bytes) !== text) {
    throw new Error('gate failed: entry does not survive a UTF-8 round trip');
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`gate failed: ${text.length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (!text.trim()) throw new Error('gate failed: entry is whitespace only');
  if (text !== text.trim()) {
    throw new Error('gate failed: entry has leading or trailing whitespace');
  }
  if (text.includes('\n') || text.includes('\r')) {
    throw new Error('gate failed: entry must be a single line');
  }
}

selfCheck(LINE);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, 'utf8');
const written = readFileSync(OUT, 'utf8');
if (written !== LINE) throw new Error('gate failed: written file does not match the line');
console.log(`Wrote ${OUT}: ${LINE.length} characters (gate passed)`);
