# Using this site with Figma

## 1. Bring the design system into Figma

`tokens.json` (in this folder) holds every design decision of the site: colors for light and dark mode, the 11 chapter colors, type sizes and weights, radius, shadows, and motion curves. It uses the standard design-tokens format (W3C DTCG).

To import it:

1. In Figma, open your file and run the **Tokens Studio for Figma** plugin.
2. Choose **Load from file / JSON** and pick `design/tokens.json`.
3. Create Figma **Variables** (Light and Dark modes) and **Styles** from the token sets.

The CSS in `css/styles.css` is the source of truth. If you change a token, change it there too (the names match: `color.light.accent` → `--accent`).

## 2. Connect Figma to Claude Code (so Claude can read your Figma designs)

This needs your Figma account, so you have to do it yourself once:

- **Figma desktop app (Dev Mode MCP server):**
  1. Open Figma desktop → **Preferences → Enable Dev Mode MCP Server**.
  2. In a terminal, run:
     `claude mcp add --transport http figma http://127.0.0.1:3845/mcp`
- **Or use Figma's remote MCP server:**
  run `claude mcp add --transport http figma https://mcp.figma.com/mcp`, then `/mcp` in Claude Code to sign in.

After that, restart Claude Code. Claude can then read a selected frame or a Figma link and update the site to match it.
