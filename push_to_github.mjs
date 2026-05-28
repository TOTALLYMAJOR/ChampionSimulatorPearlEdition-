import { execSync } from "child_process";

const token = process.env.GITHUB_TOKEN;
if (!token) { console.error("GITHUB_TOKEN not set"); process.exit(1); }

const remote = `https://TOTALLYMAJOR:${token}@github.com/TOTALLYMAJOR/ChampionSimulatorPearlEdition-.git`;

function run(cmd) {
  console.log("$", cmd.replace(token, "***"));
  const out = execSync(cmd, { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] });
  if (out) console.log(out);
  return out;
}

try {
  run(`git config user.email "agent@replit.com"`);
  run(`git config user.name "Replit Agent"`);
} catch {}

try {
  run(`git remote set-url origin "${remote}"`);
} catch {
  run(`git remote add origin "${remote}"`);
}

run(`git push -u origin main`);
console.log("Done! Code pushed to GitHub.");
