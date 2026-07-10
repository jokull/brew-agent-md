/**
 * Curated Homebrew formulae that give coding agents useful, distinct powers.
 * `command` is intentionally explicit: an installed formula is not assumed to
 * be usable until that executable is on PATH.
 */
export const RINGS = ["essential", "productive", "kitchensink"];

export const RING_LABELS = {
  essential: "Essential",
  productive: "Productive",
  kitchensink: "Kitchen sink"
};

export const CATALOG = [
  { ring: "essential", formula: "ripgrep", command: "rg", priority: "high", use: "Use `rg` for repository text search; it is fast and respects ignore files. Prefer it to recursive `grep`.", install: "brew install ripgrep" },
  { ring: "essential", formula: "fd", command: "fd", priority: "high", use: "Use `fd` for fast file discovery instead of broad `find` traversals when its filters fit.", install: "brew install fd" },
  { ring: "essential", formula: "jq", command: "jq", priority: "high", use: "Use `jq` to inspect, filter, and transform JSON rather than parsing JSON with fragile text pipelines.", install: "brew install jq" },
  { ring: "essential", formula: "yq", command: "yq", priority: "high", use: "Use `yq` for structured YAML, TOML, XML, or JSON edits and queries; preserve formatting-sensitive files carefully.", install: "brew install yq" },
  { ring: "essential", formula: "ast-grep", command: "ast-grep", priority: "high", use: "Use `ast-grep` for syntax-aware search or narrowly scoped structural rewrites; use `rg` for literal text search and preview matches before changing files.", install: "brew install ast-grep" },
  { ring: "essential", formula: "git", command: "git", tableStakes: true, use: "Use `git status` and targeted diffs to understand the working tree; do not overwrite unrelated user changes.", install: "brew install git" },
  { ring: "essential", formula: "gh", command: "gh", use: "Use `gh` for GitHub issues, pull requests, checks, and releases when repository context authorizes it.", install: "brew install gh" },
  { ring: "essential", formula: "tmux", command: "tmux", priority: "high", use: "When running a CLI interactively, use `tmux` so the session stays attachable and can receive input.", install: "brew install tmux" },
  { ring: "essential", formula: "curl", command: "curl", tableStakes: true, use: "Use `curl` for explicit HTTP requests; combine it with `jq` for JSON APIs and avoid exposing credentials in shell history.", install: "brew install curl" },
  { ring: "essential", formula: "gnu-sed", command: "gsed", use: "Use `gsed` only when GNU sed behavior is specifically needed; keep portable scripts compatible with the platform where possible.", install: "brew install gnu-sed" },

  { ring: "productive", formula: "fzf", command: "fzf", use: "Use `fzf` only in an interactive terminal for fuzzy selection; do not make automation depend on its UI.", install: "brew install fzf" },
  { ring: "productive", formula: "bat", command: "bat", use: "Use `bat` for readable, syntax-highlighted file inspection when color output is useful; use `sed` or `cat` for machine-oriented output.", install: "brew install bat" },
  { ring: "productive", formula: "eza", command: "eza", use: "Use `eza` for a readable directory overview; do not parse its human-oriented output.", install: "brew install eza" },
  { ring: "productive", formula: "zoxide", command: "zoxide", use: "Use `zoxide` for interactive directory jumps only; scripts should use explicit paths.", install: "brew install zoxide" },
  { ring: "productive", formula: "direnv", command: "direnv", use: "Respect `direnv` project environments, but inspect `.envrc` before authorizing or changing it.", install: "brew install direnv" },
  { ring: "productive", formula: "just", command: "just", priority: "contextual", use: "Check `just --list` and use documented recipes for repeatable project tasks.", install: "brew install just" },
  { ring: "productive", formula: "watchexec", command: "watchexec", priority: "contextual", use: "Use `watchexec` for supervised local watch loops; run it in `tmux` if it needs ongoing observation.", install: "brew install watchexec" },
  { ring: "productive", formula: "hyperfine", command: "hyperfine", use: "Use `hyperfine` for repeatable command performance comparisons rather than timing a single run.", install: "brew install hyperfine" },
  { ring: "productive", formula: "difftastic", command: "difft", use: "Use `difft` to review syntax-aware diffs when a plain line diff is ambiguous; do not parse its presentation output.", install: "brew install difftastic" },
  { ring: "productive", formula: "delta", command: "delta", use: "Use `delta` for human-friendly diffs; use plain `git diff` when output must be parsed.", install: "brew install git-delta" },
  { ring: "productive", formula: "sd", command: "sd", use: "Use `sd` for simple, previewable literal or regex substitutions; inspect the diff and use a project formatter afterward.", install: "brew install sd" },
  { ring: "productive", formula: "scc", command: "scc", use: "Use `scc` for fast codebase language and line-count summaries instead of reading broad directory trees.", install: "brew install scc" },
  { ring: "productive", formula: "shellcheck", command: "shellcheck", priority: "high", use: "Run `shellcheck` on shell changes when applicable and resolve relevant diagnostics.", install: "brew install shellcheck" },
  { ring: "productive", formula: "shfmt", command: "shfmt", priority: "high", use: "Use `shfmt` to format shell scripts after edits, respecting the repository's existing style.", install: "brew install shfmt" },
  { ring: "productive", formula: "tldr", command: "tldr", use: "Use `tldr` for concise command examples before reaching for a full manual page.", install: "brew install tealdeer" },
  { ring: "productive", formula: "tree", command: "tree", use: "Use `tree` with depth and ignore limits for concise structure snapshots; avoid dumping large dependency directories.", install: "brew install tree" },
  { ring: "productive", formula: "sqlite", command: "sqlite3", use: "Use `sqlite3` for safe, targeted inspection of SQLite databases; make mutations only when requested.", install: "brew install sqlite" },
  { ring: "productive", formula: "duckdb", command: "duckdb", use: "Use `duckdb` for targeted ad-hoc analysis of CSV, Parquet, JSON, and SQLite data; keep queries read-only unless a mutation is requested.", install: "brew install duckdb" },
  { ring: "productive", formula: "qsv", command: "qsv", use: "Use `qsv` for fast, schema-aware CSV inspection and summaries instead of loading large CSV files into context.", install: "brew install qsv" },

  { ring: "kitchensink", formula: "httpie", command: "http", use: "Use `http` (HTTPie) for readable exploratory API calls; use `curl` when exact portable syntax matters.", install: "brew install httpie" },
  { ring: "kitchensink", formula: "xh", command: "xh", use: "Use `xh` as a fast HTTPie-compatible client for exploratory API calls.", install: "brew install xh" },
  { ring: "kitchensink", formula: "miller", command: "mlr", use: "Use `mlr` for structured CSV, TSV, JSON, and line-oriented data transformations.", install: "brew install miller" },
  { ring: "kitchensink", formula: "csvkit", command: "csvcut", use: "Use `csvkit` for CSV inspection and transformations instead of ad-hoc delimiter parsing.", install: "brew install csvkit" },
  { ring: "kitchensink", formula: "pandoc", command: "pandoc", use: "Use `pandoc` for deliberate document format conversions; inspect conversion output before replacing source artifacts.", install: "brew install pandoc" },
  { ring: "kitchensink", formula: "poppler", command: "pdftotext", use: "Use Poppler tools such as `pdftotext` for PDF inspection and text extraction.", install: "brew install poppler" },
  { ring: "kitchensink", formula: "imagemagick", command: "magick", use: "Use ImageMagick for raster inspection and conversions; write derived files rather than overwriting originals by default.", install: "brew install imagemagick" },
  { ring: "kitchensink", formula: "ffmpeg", command: "ffmpeg", use: "Use `ffmpeg` for media inspection and conversion; preserve originals unless replacement is explicitly requested.", install: "brew install ffmpeg" },
  { ring: "kitchensink", formula: "exiftool", command: "exiftool", use: "Use `exiftool` to inspect media metadata; metadata writes need explicit authorization.", install: "brew install exiftool" },
  { ring: "kitchensink", formula: "sops", command: "sops", use: "Use `sops` for encrypted configuration only when the project already uses it; never print or log decrypted secrets.", install: "brew install sops" },
  { ring: "kitchensink", formula: "age", command: "age", use: "Use `age` for file encryption workflows with supplied keys; do not invent or publish keys.", install: "brew install age" },
  { ring: "kitchensink", formula: "trivy", command: "trivy", use: "Use `trivy` for dependency, filesystem, and container security scans; treat findings as evidence to investigate.", install: "brew install trivy" },
  { ring: "kitchensink", formula: "semgrep", command: "semgrep", use: "Use `semgrep` when a repository provides rules or a security-oriented structural scan is appropriate; scope scans and review findings before changes.", install: "brew install semgrep" },
  { ring: "kitchensink", formula: "actionlint", command: "actionlint", priority: "contextual", use: "Run `actionlint` after editing GitHub Actions workflows when it is relevant to the change.", install: "brew install actionlint" },
  { ring: "kitchensink", formula: "hadolint", command: "hadolint", use: "Run `hadolint` on Dockerfile changes when it is relevant to the change.", install: "brew install hadolint" },
  { ring: "kitchensink", formula: "docker", packageType: "cask", command: "docker", use: "Use Docker only with explicit project context; inspect running resources before destructive container or volume actions.", install: "brew install --cask docker" },
  { ring: "kitchensink", formula: "kubectl", command: "kubectl", use: "Inspect Kubernetes context and namespace before any mutating command; prefer read-only queries by default.", install: "brew install kubectl" },
  { ring: "kitchensink", formula: "helm", command: "helm", use: "Use Helm to inspect releases and rendered manifests; do not upgrade or uninstall without authorization.", install: "brew install helm" },
  { ring: "kitchensink", formula: "terraform", command: "terraform", use: "Use `terraform plan` to inspect infrastructure changes; do not apply without explicit authorization.", install: "brew install terraform" },
  { ring: "kitchensink", formula: "lazygit", command: "lazygit", use: "Use `lazygit` only interactively and review staged changes before committing.", install: "brew install lazygit" }
];

export function catalogForRing(rings = RINGS) {
  return CATALOG.filter((tool) => rings.includes(tool.ring));
}
