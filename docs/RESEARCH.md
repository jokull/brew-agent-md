# Catalog research notes

This catalog is not an attempt to call every modern terminal tool useful to an agent. It is a practical synthesis of recommendations recurring in coding-agent communities, modern-Unix curations, and tool projects' own documentation as of 2026-07-10.

## The high-confidence agent core

`ripgrep`, `fd`, `jq`, `yq`, `tmux`, `gh`, and especially `ast-grep` recur in agent-oriented recommendations. They have a direct effect on the operations that otherwise make an agent waste time or context: locating a small file set, returning structured data, retaining interactive work, reaching GitHub state, and distinguishing syntax from text.

- The [agentic-coding tool guide](https://agenticoding.ai/developer-tools/cli-tools) calls out `ripgrep`/`fd` for search and discovery, `tmux`/Zellij for session management, and `fzf`, `zoxide`, and `lazygit` for interactive workflows.
- A recent [Claude Code community discussion](https://www.reddit.com/r/ClaudeAI/comments/1ub11yd/supercharging_claude_code_with_the_right_cli_tools/) ranks `ast-grep`, `difftastic`, and `shellcheck` highest after the common `rg`/`jq` baseline; it also identifies `sd`, `scc`, `yq`, `hyperfine`, `watchexec`, and `delta` as useful complements.
- `ast-grep`'s [own project documentation](https://github.com/ast-grep/ast-grep) confirms it is installable through Homebrew and is designed for structural search, linting, and rewriting.

## Why the rings differ

**Essential** is deliberately small and applies across most Unix coding work. It starts with lexical (`rg`) and structural (`ast-grep`) search, plus file discovery and structured-data inspection. It has the clearest connection to keeping retrieval bounded: a search policy for agents recommends lexical search first, structural search for syntax, and concise, capped output instead of raw dumps. [Code Search for AI Agents](https://ceaksan.com/en/code-search-for-ai-agents-which-tool-when)

**Productive** contains tools that help once a repository or task warrants them: safe shell checks, syntax-aware diffs, fast data summaries, task runners, and file-watch loops. `duckdb` and `qsv` are included because agent users specifically describe avoiding throwaway parsers and huge CSV reads with query-oriented CLIs; they are not defaults for every codebase.

**Kitchen sink** contains domain-specific capabilities—media, PDFs, security, containers, cloud, and infrastructure. They can be excellent, but a generic user-level instruction file must not push agents toward them without task context.

The broader [Awesome Modern CLI](https://github.com/thegdsks/awesome-modern-cli) list helped cross-check the categories, but it is intentionally much broader than this project. Its human-interface tools are retained only when they have a clear agent workflow value, and their catalog guidance explicitly says not to depend on presentation-oriented output in automation.

## Selection rules

Add a package only if it has all of the following:

1. A stable Homebrew package and known executable name.
2. A concrete task where it is more accurate, faster, or more output-bounded than a generic fallback.
3. Guidance that is safe in a user-level agent instruction file.
4. A place in the rings that does not imply every user should install it.

This is why the CLI emits a read-only checkup rather than automatically installing a bundle or writing instructions. It gives the user or a following agent grounded availability and documentation status before any choice is made.
