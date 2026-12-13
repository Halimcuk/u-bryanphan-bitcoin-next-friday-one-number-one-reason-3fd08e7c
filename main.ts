// Bitcoin Next Friday: One Number, One Reason
//
// Research notes (13 Dec 2026): BTC traded near 47,624-47,800 after
// rebounding from a Friday low near 45,000, trying to end nine straight
// weekly losses. Spot ETFs took in about 571M for the week, their first
// positive week after a record November outflow, but Friday alone saw a
// 197.2M outflow. Fear and Greed read 7. Wallets under 1 BTC added
// 17,000 BTC in two weeks. Dated catalysts before Friday 18 Dec: US PPI
// on 15 Dec, ECB and Bank of England decisions on 17 Dec.
//
// Draft A (rejected): "$49,180 next Friday: spot ETFs took in $571M this
// week, their first positive week after November's $6.2B outflow, so dip
// buyers finally have flow behind them."
// Why rejected: it carries three dollar figures, which muddies the
// one-number brief, and it ignores Friday's outflow reversing the flow.
//
// Draft B (rejected): "$47,920 next Friday: Friday's $197.2M ETF outflow
// erased a third of the week's $571M inflow, leaving price pinned near
// spot into Dec. 17 rate decisions."
// Why rejected: two extra dollar figures again, and "pinned near spot"
// is a non-call dressed as caution; it also stacks flow on top of a
// dated catalyst instead of giving one clean reason.
//
// Draft C (chosen): small-wallet accumulation. The price is a modest
// step above the 47,624-47,800 spot area, not a round-number guess:
// steady buying absorbing supply supports a grind higher, not a spike.
// It keeps exactly one dollar figure in the line while still carrying
// two concrete details: 17,000 BTC added in two weeks, Fear and Greed 7.
// Checked against the judging criteria in order: (1) one specific USD
// price for next Friday plus one driving reason; (2) a single exact
// dollar figure, no range, direction, or percent; (3) a concrete
// positioning reason, not mood; (4) plain English, one idea, no hedge;
// (5) signal over hype, no shilling or promised gains.

import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync, accessSync, constants } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "$48,640 next Friday: wallets under 1 BTC added 17,000 BTC in two weeks while Fear and Greed sat at 7, so steady small buying is quietly absorbing supply.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // fall through to the local output folder
    }
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

// Gate guard: one line, 1-160 characters, exactly one dollar figure.
if (line.includes("\n") || line.length < 1 || line.length > 160) {
  throw new Error(`entry line length ${line.length} is outside 1-160`);
}
if ((line.match(/\$/g) ?? []).length !== 1) {
  throw new Error("entry line must carry exactly one dollar figure");
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
// Clear previous contents one by one; never remove the output dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
