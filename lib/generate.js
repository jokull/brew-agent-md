import { CATALOG, RINGS, RING_LABELS } from "./catalog.js";

export function parseRings(value) {
  if (!value || value === "all") return RINGS;
  const rings = value.split(",").map((ring) => ring.trim());
  const invalid = rings.filter((ring) => !RINGS.includes(ring));
  if (invalid.length) throw new Error(`Unknown ring: ${invalid.join(", ")}. Use ${RINGS.join(", ")}, or all.`);
  return rings;
}

function toolState(tool, available, installedButUnavailable, cataloguedIn) {
  if (available.has(tool.command)) return cataloguedIn.length ? `available; documented in ${cataloguedIn.map((path) => `\`${path}\``).join(", ")}` : "available; not documented";
  if (installedButUnavailable.has(tool.formula)) return cataloguedIn.length ? `installed but not on PATH; documented in ${cataloguedIn.map((path) => `\`${path}\``).join(", ")}` : "installed but not on PATH";
  return cataloguedIn.length ? `not installed; mentioned in ${cataloguedIn.map((path) => `\`${path}\``).join(", ")}` : "not installed";
}

export function renderCheckup({ available, installedButUnavailable = new Set(), brewAvailable, instructionFiles = [], catalogued = new Map(), rings = RINGS }) {
  // `git` and `curl` are catalogued for reference, but are baseline Unix/dev
  // capabilities and do not deserve a user-instruction-file recommendation.
  const selected = CATALOG.filter((tool) => rings.includes(tool.ring) && !tool.tableStakes);
  const lines = [
    "# Homebrew CLI checkup",
    "",
    "Read-only inventory of Homebrew CLI capabilities and the agent-instruction files that mention them.",
    "",
    `Homebrew: ${brewAvailable ? "available" : "not detected"}. A tool is available only when its Homebrew package is installed and its executable is on PATH.`,
    "",
    "## Instruction files inspected",
    ""
  ];
  if (instructionFiles.length) {
    for (const file of instructionFiles) lines.push(`- \`${file.path}\``);
  } else {
    lines.push("- No user or ancestor-project `AGENTS.md` / `CLAUDE.md` files found.");
  }
  if (installedButUnavailable.size) {
    const packages = [...installedButUnavailable].map((formula) => `\`${formula}\``).join(", ");
    lines.push("", "## Needs attention", "", `- Installed but not on PATH: ${packages}. Fix PATH or verify the binary before documenting it.`);
  }
  for (const ring of rings) {
    lines.push("", `## ${RING_LABELS[ring]}`, "");
    for (const tool of selected.filter((item) => item.ring === ring)) {
      const documentedIn = catalogued.get(tool.command) ?? [];
      const state = toolState(tool, available, installedButUnavailable, documentedIn);
      const suggestion = available.has(tool.command) && !documentedIn.length
        ? ` Consider documenting: ${tool.use}`
        : !available.has(tool.command) && tool.priority
          ? ` Suggestion: ${tool.use} Install: \`${tool.install}\`.`
          : "";
      lines.push(`- \`${tool.formula}\` → \`${tool.command}\` — ${state}.${suggestion}`);
    }
  }
  return `${lines.join("\n")}\n`;
}

export function renderCatalog({ rings = RINGS }) {
  const lines = ["# Homebrew CLI catalog", "", "Curated tools that are useful to coding agents. These are recommendations, not guarantees: check the local machine before using one."];
  for (const ring of rings) {
    lines.push("", `## ${RING_LABELS[ring]}`, "", "| Package | Command | Install | Why it helps |", "| --- | --- | --- | --- |");
    for (const tool of CATALOG.filter((item) => item.ring === ring)) {
      const packageName = tool.packageType === "cask" ? `${tool.formula} (cask)` : tool.formula;
      lines.push(`| \`${packageName}\` | \`${tool.command}\` | \`${tool.install}\` | ${tool.use.replaceAll("`", "")} |`);
    }
  }
  return `${lines.join("\n")}\n`;
}
