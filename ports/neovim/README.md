# Fovea for Neovim

Generated from `palette/fovea.json` by `node scripts/build.mjs`.

Includes both flavors plus automatic switching based on `vim.o.background`:
- **Fovea Dusk** (`:colorscheme fovea-dusk`) — Warm charcoal (`#211f1c`) + warm parchment (`#dfd7cb`) for low-light sessions.
- **Fovea Paper** (`:colorscheme fovea-paper`) — Warm paper (`#f2ede4`) + deep warm ink (`#332f2a`) for daylight sessions.
- **Auto** (`:colorscheme fovea`) — Follows `vim.o.background` (`dark` → Dusk, `light` → Paper).

Includes highlight groups for core UI, standard syntax, Treesitter, Diagnostics, LSP semantic tokens, GitSigns, Telescope, Neo-tree, NvimTree, blink.cmp, nvim-cmp, WhichKey, indent-blankline, lazy.nvim, rainbow-delimiters, and built-in **lualine** themes.

## Installation

### lazy.nvim (Recommended)

```lua
{
  "buraksaribas/fovea",
  name = "fovea",
  lazy = false,
  priority = 1000,
  opts = {
    flavor = "auto", -- "auto" | "dusk" | "paper"
    transparent = false,
    terminal_colors = true,
  },
  config = function(plugin, opts)
    vim.opt.rtp:append(plugin.dir .. "/ports/neovim")
    require("fovea").setup(opts)
    vim.cmd.colorscheme("fovea")
  end,
}
```

### lazy.nvim (Local Checkout)

```lua
{
  dir = "/path/to/fovea/ports/neovim",
  name = "fovea",
  lazy = false,
  priority = 1000,
  config = function()
    require("fovea").setup()
    vim.cmd.colorscheme("fovea")
  end,
}
```

### Native `packpath`

```bash
git clone https://github.com/buraksaribas/fovea.git ~/.config/fovea
mkdir -p ~/.local/share/nvim/site/pack/fovea/start
ln -s ~/.config/fovea/ports/neovim ~/.local/share/nvim/site/pack/fovea/start/fovea
```

## Configuration

```lua
require("fovea").setup({
  flavor = "auto", -- "auto" | "dusk" | "paper"
  transparent = false,
  terminal_colors = true,
  styles = {
    comments = { italic = true },
    parameters = { italic = true },
    keywords = {},
    functions = {},
  },
  on_highlights = function(hl, c)
    -- Customize any highlight group using palette table `c`
  end,
})
```

## lualine

```lua
require("lualine").setup({
  options = {
    theme = "fovea", -- or "fovea-dusk" / "fovea-paper"
  },
})
```
