# Turn $25 Into More in 7 Days: One Line

[![make.fun](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![rank](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/vr23zone/turn-25-more-repo/rank.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![reward](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/vr23zone/turn-25-more-repo/reward.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)

Entry for the [make.fun bounty "Turn $25 Into More in 7 Days: One Line"](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e).

**Slug:** `u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e`
**Deadline:** Friday 5 December 2026, 21:25 WIB
**Prize pool:** $2

## The line

> Buy a $15 headlight-restoration kit and $10 of flyers today, charge $40 per car at owners' driveways, restore 10 cars in 7 days for $400; if bookings stall, cut to $30 and pitch used-car lots.

## Why this plan

The whole $25 is spent on day one and every dollar has a job: $15 buys a
headlight-restoration kit (one kit covers far more than ten cars, so the
cost is not paid again mid-week) and $10 buys the flyers that bring the
bookings. The service itself carries no rent and no inventory — cloudy
headlights are restored at the owner's own driveway for $40 a car, a real
price for a job drivers visibly need before inspection or resale. Ten cars
in seven days is $400, a target a reader can check against the arithmetic
in the line itself. And the plan does not pretend the first attempt always
works: if flyer bookings stall, the price drops to $30 and the same job is
pitched to used-car lots, which always need clear lenses to sell cars.

## Run

```sh
node main.ts
```

Pure Node standard library only (no network, no randomness,
deterministic). Writes `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`)
and prints the character count after a self-check against the gate:
UTF-8 text, 1–240 characters, a single line.

## License

MIT — see [LICENSE](LICENSE).
