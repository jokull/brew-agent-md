#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, resolve } from "node:path";
import { CATALOG } from "../lib/catalog.js";
import { parseRings, renderCatalog, renderCheckup } from "../lib/generate.js";

function usage() {
  return `Usage: brew-agent-md [options]\n\nRun a read-only Homebrew CLI checkup. It scans installed packages and local\nAGENTS.md / CLAUDE.md files, then reports availability and documentation gaps.\n\nOptions:\n  --catalog            Print the curated Homebrew catalog without scanning\n  --ring <rings>       Comma-separated: essential,productive,kitchensink (default: all)\n  --help               Show this help\n\nExamples:\n  npx brew-agent-md\n  npx brew-agent-md --ring essential,productive\n  npx brew-agent-md --catalog --ring essential\n`;
}

function commandOnPath(command) {
  try {
    execFileSync("sh", ["-lc", "command -v -- \"$1\" >/dev/null 2>&1", "sh", command], { stdio: "ignore" });
    return true;
  } catch { return false; }
}

function installedBrewPackages(type) {
  if (!commandOnPath("brew")) return new Set();
  try {
    return new Set(execFileSync("brew", ["list", `--${type}`], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim().split("\n").filter(Boolean));
  } catch { return new Set(); }
}

function scanAvailable() {
  const formulas = installedBrewPackages("formula");
  const casks = installedBrewPackages("cask");
  const available = new Set();
  const installedButUnavailable = new Set();
  for (const tool of CATALOG) {
    const packages = tool.packageType === "cask" ? casks : formulas;
    if (!packages.has(tool.formula)) continue;
    if (commandOnPath(tool.command)) available.add(tool.command);
    else installedButUnavailable.add(tool.formula);
  }
  return { available, installedButUnavailable, brewAvailable: commandOnPath("brew") };
}

function instructionFiles() {
  const candidates = [
    resolve(homedir(), ".claude", "CLAUDE.md"),
    resolve(homedir(), ".codex", "AGENTS.md"),
    resolve(homedir(), ".agents", "AGENTS.md")
  ];
  let current = process.cwd();
  while (true) {
    candidates.push(resolve(current, "AGENTS.md"), resolve(current, "CLAUDE.md"));
    const parent = dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return [...new Set(candidates)].filter((path) => existsSync(path)).map((path) => ({ path, content: readFileSync(path, "utf8") }));
}

function hasToken(content, token) {
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^A-Za-z0-9_-])${escaped}($|[^A-Za-z0-9_-])`, "m").test(content);
}

function cataloguedTools(files) {
  const result = new Map();
  for (const tool of CATALOG) {
    const mentionedIn = files.filter((file) => hasToken(file.content, tool.command) || hasToken(file.content, tool.formula)).map((file) => file.path);
    if (mentionedIn.length) result.set(tool.command, mentionedIn);
  }
  return result;
}

const args = process.argv.slice(2);
let catalog = false;
let ringsValue;
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === "--help" || arg === "-h") { process.stdout.write(usage()); process.exit(0); }
  if (arg === "--catalog") { catalog = true; continue; }
  if (arg === "--ring") {
    const value = args[++i];
    if (!value || value.startsWith("--")) throw new Error(`${arg} needs a value.`);
    ringsValue = value;
    continue;
  }
  throw new Error(`Unknown option: ${arg}\n\n${usage()}`);
}
const rings = parseRings(ringsValue);
if (catalog) { process.stdout.write(renderCatalog({ rings })); process.exit(0); }
const status = scanAvailable();
const files = instructionFiles();
process.stdout.write(renderCheckup({ ...status, instructionFiles: files, catalogued: cataloguedTools(files), rings }));
