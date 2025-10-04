
import type { ColorPalette } from '../types';

const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255,
      }
    : { r: 0, g: 0, b: 0 };
};

const generateVSCodeConfig = (colors: ColorPalette): string => {
  const config = {
    "workbench.colorCustomizations": {
      "terminal.background": colors.background,
      "terminal.foreground": colors.foreground,
      "terminalCursor.background": colors.cursor,
      "terminalCursor.foreground": colors.cursor,
      "terminal.ansiBlack": colors.black,
      "terminal.ansiRed": colors.red,
      "terminal.ansiGreen": colors.green,
      "terminal.ansiYellow": colors.yellow,
      "terminal.ansiBlue": colors.blue,
      "terminal.ansiMagenta": colors.magenta,
      "terminal.ansiCyan": colors.cyan,
      "terminal.ansiWhite": colors.white,
      "terminal.ansiBrightBlack": colors.brightBlack,
      "terminal.ansiBrightRed": colors.brightRed,
      "terminal.ansiBrightGreen": colors.brightGreen,
      "terminal.ansiBrightYellow": colors.brightYellow,
      "terminal.ansiBrightBlue": colors.brightBlue,
      "terminal.ansiBrightMagenta": colors.brightMagenta,
      "terminal.ansiBrightCyan": colors.brightCyan,
      "terminal.ansiBrightWhite": colors.brightWhite,
      "activityBar.background": colors.background,
      "activityBar.foreground": colors.foreground,
      "activityBarBadge.background": colors.accent,
      "activityBarBadge.foreground": colors.background,
      "sideBar.background": colors.background,
      "sideBar.foreground": colors.foreground,
      "sideBar.border": colors.black,
      "editor.background": colors.background,
      "editor.foreground": colors.foreground,
      "editorGroupHeader.tabsBackground": colors.background,
      "tab.inactiveBackground": colors.background,
      "tab.activeBackground": colors.black,
      "statusBar.background": colors.background,
      "statusBar.foreground": colors.foreground,
      "statusBar.noFolderBackground": colors.background,
      "statusBar.debuggingBackground": colors.accent,
      "statusBar.debuggingForeground": colors.background,
    },
  };
  return JSON.stringify(config, null, 2);
};

const generateWindowsTerminalConfig = (colors: ColorPalette): string => {
  const config = {
    "name": "Generated Theme",
    "background": colors.background,
    "foreground": colors.foreground,
    "cursorColor": colors.cursor,
    "selectionBackground": colors.brightBlack,

    "black": colors.black,
    "red": colors.red,
    "green": colors.green,
    "yellow": colors.yellow,
    "blue": colors.blue,
    "purple": colors.magenta,
    "cyan": colors.cyan,
    "white": colors.white,
    "brightBlack": colors.brightBlack,
    "brightRed": colors.brightRed,
    "brightGreen": colors.brightGreen,
    "brightYellow": colors.brightYellow,
    "brightBlue": colors.brightBlue,
    "brightPurple": colors.brightMagenta,
    "brightCyan": colors.brightCyan,
    "brightWhite": colors.brightWhite,
  };
  return `// Add this object to the "schemes" array in your settings.json\n\n${JSON.stringify(config, null, 2)}`;
};

const generateIterm2Config = (colors: ColorPalette): string => {
  const createColorDict = (
    name: string,
    hex: string,
  ): string => {
    const { r, g, b } = hexToRgb(hex);
    return `
    <key>${name}</key>
    <dict>
        <key>Color Space</key>
        <string>sRGB</string>
        <key>Red Component</key>
        <real>${r.toFixed(4)}</real>
        <key>Green Component</key>
        <real>${g.toFixed(4)}</real>
        <key>Blue Component</key>
        <real>${b.toFixed(4)}</real>
    </dict>`;
  };

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    ${createColorDict('Ansi 0 Color', colors.black)}
    ${createColorDict('Ansi 1 Color', colors.red)}
    ${createColorDict('Ansi 2 Color', colors.green)}
    ${createColorDict('Ansi 3 Color', colors.yellow)}
    ${createColorDict('Ansi 4 Color', colors.blue)}
    ${createColorDict('Ansi 5 Color', colors.magenta)}
    ${createColorDict('Ansi 6 Color', colors.cyan)}
    ${createColorDict('Ansi 7 Color', colors.white)}
    ${createColorDict('Ansi 8 Color', colors.brightBlack)}
    ${createColorDict('Ansi 9 Color', colors.brightRed)}
    ${createColorDict('Ansi 10 Color', colors.brightGreen)}
    ${createColorDict('Ansi 11 Color', colors.brightYellow)}
    ${createColorDict('Ansi 12 Color', colors.brightBlue)}
    ${createColorDict('Ansi 13 Color', colors.brightMagenta)}
    ${createColorDict('Ansi 14 Color', colors.brightCyan)}
    ${createColorDict('Ansi 15 Color', colors.brightWhite)}
    ${createColorDict('Background Color', colors.background)}
    ${createColorDict('Foreground Color', colors.foreground)}
    ${createColorDict('Cursor Color', colors.cursor)}
    ${createColorDict('Selection Color', colors.brightBlack)}
    ${createColorDict('Selected Text Color', colors.foreground)}
</dict>
</plist>`;
};

const generateAlacrittyConfig = (colors: ColorPalette): string => {
  const sanitizeHex = (hex: string) => `'${hex}'`;
  return `# Add this to your alacritty.yml file
colors:
  primary:
    background: ${sanitizeHex(colors.background)}
    foreground: ${sanitizeHex(colors.foreground)}

  cursor:
    text: ${sanitizeHex(colors.background)}
    cursor: ${sanitizeHex(colors.cursor)}

  normal:
    black:   ${sanitizeHex(colors.black)}
    red:     ${sanitizeHex(colors.red)}
    green:   ${sanitizeHex(colors.green)}
    yellow:  ${sanitizeHex(colors.yellow)}
    blue:    ${sanitizeHex(colors.blue)}
    magenta: ${sanitizeHex(colors.magenta)}
    cyan:    ${sanitizeHex(colors.cyan)}
    white:   ${sanitizeHex(colors.white)}

  bright:
    black:   ${sanitizeHex(colors.brightBlack)}
    red:     ${sanitizeHex(colors.brightRed)}
    green:   ${sanitizeHex(colors.brightGreen)}
    yellow:  ${sanitizeHex(colors.brightYellow)}
    blue:    ${sanitizeHex(colors.brightBlue)}
    magenta: ${sanitizeHex(colors.brightMagenta)}
    cyan:    ${sanitizeHex(colors.brightCyan)}
    white:   ${sanitizeHex(colors.brightWhite)}`;
};


const generateHyperConfig = (colors: ColorPalette): string => {
  return `// Add this to your .hyper.js module.exports
module.exports = {
  config: {
    // ...
    colors: {
      black: '${colors.black}',
      red: '${colors.red}',
      green: '${colors.green}',
      yellow: '${colors.yellow}',
      blue: '${colors.blue}',
      magenta: '${colors.magenta}',
      cyan: '${colors.cyan}',
      white: '${colors.white}',
      lightBlack: '${colors.brightBlack}',
      lightRed: '${colors.brightRed}',
      lightGreen: '${colors.brightGreen}',
      lightYellow: '${colors.brightYellow}',
      lightBlue: '${colors.brightBlue}',
      lightMagenta: '${colors.brightMagenta}',
      lightCyan: '${colors.brightCyan}',
      lightWhite: '${colors.brightWhite}',
    },
    backgroundColor: '${colors.background}',
    foregroundColor: '${colors.foreground}',
    cursorColor: '${colors.cursor}',
    selectionColor: 'rgba(130, 140, 150, 0.3)',
    // ...
  }
};`;
};

const generateSlackConfig = (colors: ColorPalette): string => {
  const themeValues = [
    colors.background, // Column BG
    colors.black,      // Menu BG Hover
    colors.accent,     // Active Item
    colors.foreground, // Active Item Text
    colors.black,      // Hover Item
    colors.foreground, // Text Color
    colors.accent,     // Active Presence
    colors.green,      // Mention Badge
  ];
  return `// Copy and paste this into your Slack preferences:
// Preferences > Themes > Import theme > Paste the text
${themeValues.join(',')}`;
};

const generateShellVariablesConfig = (colors: ColorPalette): string => {
  const comment = `# Shell Environment Variables
# Source this file in your .bashrc, .zshrc, or other shell startup file.
# Example: source /path/to/this/file.sh
`;

  const variables = (Object.keys(colors) as Array<keyof ColorPalette>).map((key) => {
    const varName = key.replace(/([A-Z])/g, '_$1').toUpperCase();
    return `export ${varName}="${colors[key]}"`;
  }).join('\n');

  return `${comment}\n${variables}`;
};

const generateZshConfig = (colors: ColorPalette): string => {
  return `# Zsh Prompt Theme
# To use, source this file in your .zshrc.
# This theme uses your terminal's configured colors.

autoload -U colors && colors

# Git prompt function
git_prompt_info() {
  local ref
  if [[ "$(command git config --get-regexp '^(remote|branch)\..*\.remote$' | wc -l)" -gt 0 ]]; then
    ref=$(command git symbolic-ref --short HEAD 2>/dev/null) || \
    ref=$(command git rev-parse --short HEAD 2>/dev/null) || return 0
    // Fix: Escaped the dollar sign in \`\${ref}\` to prevent TypeScript from interpreting it as a template literal expression.
    echo " %F{magenta}\${ref}%f"
  fi
}

PROMPT='%F{blue}%~%f$(git_prompt_info) %F{white}$%f '
`;
};

const generateZshSyntaxHighlightingConfig = (colors: ColorPalette): string => {
  return `# zsh-syntax-highlighting theme
# To use, source this file in your .zshrc AFTER sourcing zsh-syntax-highlighting.sh
# This theme uses your terminal's configured colors.

typeset -A ZSH_HIGHLIGHT_STYLES

ZSH_HIGHLIGHT_STYLES=(
  'default'               'fg=white'
  'comment'               'fg=brightBlack'
  'unknown-token'         'fg=brightRed,bold'
  'command'               'fg=cyan,bold'
  'precommand'            'fg=cyan,bold'
  'arg0'                  'fg=cyan'
  'path'                  'fg=blue'
  'path_prefix'           'fg=blue'
  'function'              'fg=green'
  'builtin'               'fg=green'
  'single-hyphen-option'  'fg=yellow'
  'double-hyphen-option'  'fg=yellow'
  'redirection'           'fg=yellow'
  'single-quoted-string'  'fg=magenta'
  'double-quoted-string'  'fg=magenta'
  'variable'              'fg=red'
)
`;
};

const generateHyprlandConfig_v0_51_1 = (colors: ColorPalette): string => {
    const c = (hex: string) => hex.substring(1);
    return `# Hyprland Theme (for v0.51.1+)
# Add or merge these settings into your hyprland.conf

# -----------------------------------------------------
# General
# -----------------------------------------------------
general {
    # See https://wiki.hyprland.org/Configuring/Variables/#general
    border_size = 2
    gaps_in = 5
    gaps_out = 10
    
    # Border colors
    col.active_border = rgba(${c(colors.accent)}ff) rgba(${c(colors.cyan)}ff) 45deg
    col.inactive_border = rgba(${c(colors.brightBlack)}aa)
    col.nogroup_border = rgba(${c(colors.blue)}aa)
    col.nogroup_border_active = rgba(${c(colors.blue)}ff) rgba(${c(colors.yellow)}ff) 45deg
}

# -----------------------------------------------------
# Decoration
# -----------------------------------------------------
decoration {
    # See https://wiki.hyprland.org/Configuring/Variables/#decoration
    rounding = 8
    
    # Shadow
    drop_shadow = yes
    shadow_range = 4
    shadow_render_power = 3
    col.shadow = rgba(${c(colors.black)}ee)
    col.shadow_inactive = rgba(${c(colors.black)}55)

    # Dimming
    dim_inactive = true
    dim_strength = 0.1
}

# -----------------------------------------------------
# Group
# -----------------------------------------------------
group {
    # See https://wiki.hyprland.org/Configuring/Variables/#group
    col.border_active = rgba(${c(colors.green)}ff) rgba(${c(colors.yellow)}ff) 45deg
    col.border_inactive = rgba(${c(colors.brightBlack)}aa)
    col.border_locked_active = rgba(${c(colors.red)}ff) rgba(${c(colors.magenta)}ff) 45deg
    col.border_locked_inactive = rgba(${c(colors.red)}aa)

    groupbar {
        # See https://wiki.hyprland.org/Configuring/Variables/#group-bar
        col.active = rgba(${c(colors.accent)}ff)
        col.inactive = rgba(${c(colors.brightBlack)}cc)
        col.locked_active = rgba(${c(colors.red)}ff)
        col.locked_inactive = rgba(${c(colors.red)}cc)
    }
}

# -----------------------------------------------------
# Master Layout (for master-stack layout)
# -----------------------------------------------------
master {
    # See https://wiki.hyprland.org/Configuring/Variables/#master
    col.border_active = rgba(${c(colors.magenta)}ff) rgba(${c(colors.yellow)}ff) 45deg
    col.border_inactive = rgba(${c(colors.brightBlack)}aa)
}


# -----------------------------------------------------
# Dwindle Layout (for dwindle layout)
# -----------------------------------------------------
dwindle {
    # See https://wiki.hyprland.org/Configuring/Variables/#dwindle
    col.group_border = rgba(${c(colors.blue)}aa)
    col.group_border_active = rgba(${c(colors.blue)}ff)
}

# -----------------------------------------------------
# Miscellaneous
# -----------------------------------------------------
misc {
    # See https://wiki.hyprland.org/Configuring/Variables/#misc
    col.splash = rgba(${c(colors.foreground)}ff)
}

# -----------------------------------------------------
# Variables for other tools (e.g., waybar, wofi)
# -----------------------------------------------------
# You can define variables for other tools like waybar
# $background = #${c(colors.background)}
# $foreground = #${c(colors.foreground)}
# $accent = #${c(colors.accent)}
# $black = #${c(colors.black)}
# $red = #${c(colors.red)}
# $green = #${c(colors.green)}
# $yellow = #${c(colors.yellow)}
# $blue = #${c(colors.blue)}
# $magenta = #${c(colors.magenta)}
# $cyan = #${c(colors.cyan)}
# $white = #${c(colors.white)}
`;
};

const generateHyprlandConfig_v0_29_1 = (colors: ColorPalette): string => {
    const c = (hex: string) => hex.substring(1);
    return `# Hyprland Theme (for v0.29.1)
# Add or merge these settings into your hyprland.conf

# -----------------------------------------------------
# General
# -----------------------------------------------------
general {
    # See https://wiki.hyprland.org/Configuring/Variables/#general
    border_size = 2
    gaps_in = 5
    gaps_out = 10
    
    # Border colors
    col.active_border = rgb(${c(colors.accent)})
    col.inactive_border = rgb(${c(colors.brightBlack)})
    col.nogroup_border = rgb(${c(colors.blue)})
    col.nogroup_border_active = rgb(${c(colors.brightBlue)})
}

# -----------------------------------------------------
# Decoration
# -----------------------------------------------------
decoration {
    # See https://wiki.hyprland.org/Configuring/Variables/#decoration
    rounding = 8
    
    # Shadow
    drop_shadow = yes
    shadow_range = 4
    shadow_render_power = 3
    col.shadow = rgba(${c(colors.black)}ee)
    col.shadow_inactive = rgba(${c(colors.black)}55)

    # Dimming
    dim_inactive = true
    dim_strength = 0.1
}

# -----------------------------------------------------
# Group
# -----------------------------------------------------
group {
    # See https://wiki.hyprland.org/Configuring/Variables/#group
    col.border_active = rgb(${c(colors.green)})
    col.border_inactive = rgb(${c(colors.brightBlack)})
    col.border_locked_active = rgb(${c(colors.red)})
    col.border_locked_inactive = rgba(${c(colors.red)}aa)

    groupbar {
        # See https://wiki.hyprland.org/Configuring/Variables/#group-bar
        col.active = rgba(${c(colors.accent)}ee)
        col.inactive = rgba(${c(colors.brightBlack)}bb)
        col.locked_active = rgba(${c(colors.red)}ee)
        col.locked_inactive = rgba(${c(colors.red)}bb)
    }
}

# -----------------------------------------------------
# Master Layout (for master-stack layout)
# -----------------------------------------------------
master {
    # See https://wiki.hyprland.org/Configuring/Variables/#master
    col.border_active = rgb(${c(colors.magenta)})
    col.border_inactive = rgb(${c(colors.brightBlack)})
}


# -----------------------------------------------------
# Dwindle Layout (for dwindle layout)
# -----------------------------------------------------
dwindle {
    # See https://wiki.hyprland.org/Configuring/Variables/#dwindle
    col.group_border = rgb(${c(colors.blue)})
    col.group_border_active = rgb(${c(colors.brightBlue)})
}

# -----------------------------------------------------
# Miscellaneous
# -----------------------------------------------------
misc {
    # See https://wiki.hyprland.org/Configuring/Variables/#misc
    col.splash = rgb(${c(colors.foreground)})
}

# -----------------------------------------------------
# Variables for other tools (e.g., waybar, wofi)
# -----------------------------------------------------
# You can define variables for other tools like waybar
# $background = #${c(colors.background)}
# $foreground = #${c(colors.foreground)}
# $accent = #${c(colors.accent)}
# $black = #${c(colors.black)}
# $red = #${c(colors.red)}
# $green = #${c(colors.green)}
# $yellow = #${c(colors.yellow)}
# $blue = #${c(colors.blue)}
# $magenta = #${c(colors.magenta)}
# $cyan = #${c(colors.cyan)}
# $white = #${c(colors.white)}
`;
};

const generateFootConfig = (colors: ColorPalette): string => {
  const c = (hex: string) => hex.substring(1);

  return `# foot.ini theme
# Place in ~/.config/foot/foot.ini or include it from your main config
[colors]
foreground=${c(colors.foreground)}
background=${c(colors.background)}

## Normal colors
regular0=${c(colors.black)}
regular1=${c(colors.red)}
regular2=${c(colors.green)}
regular3=${c(colors.yellow)}
regular4=${c(colors.blue)}
regular5=${c(colors.magenta)}
regular6=${c(colors.cyan)}
regular7=${c(colors.white)}

## Bright colors
bright0=${c(colors.brightBlack)}
bright1=${c(colors.brightRed)}
bright2=${c(colors.brightGreen)}
bright3=${c(colors.brightYellow)}
bright4=${c(colors.brightBlue)}
bright5=${c(colors.brightMagenta)}
bright6=${c(colors.brightCyan)}
bright7=${c(colors.brightWhite)}

## Other colors
# The cursor option takes two colors: <text-color> <cursor-color>
cursor=${c(colors.background)} ${c(colors.cursor)}
selection-foreground=${c(colors.background)}
selection-background=${c(colors.foreground)}
`;
};


export const generateConfig = (appKey: string, colors: ColorPalette): string => {
  switch (appKey) {
    case 'vscode':
      return generateVSCodeConfig(colors);
    case 'windows-terminal':
      return generateWindowsTerminalConfig(colors);
    case 'iterm2':
      return generateIterm2Config(colors);
    case 'alacritty':
      return generateAlacrittyConfig(colors);
    case 'hyper':
      return generateHyperConfig(colors);
    case 'slack':
      return generateSlackConfig(colors);
    case 'shell-variables':
      return generateShellVariablesConfig(colors);
    case 'zsh':
      return generateZshConfig(colors);
    case 'zsh-syntax-highlighting':
      return generateZshSyntaxHighlightingConfig(colors);
    case 'hyprland-v0.51.1':
      return generateHyprlandConfig_v0_51_1(colors);
    case 'hyprland-v0.29.1':
      return generateHyprlandConfig_v0_29_1(colors);
    case 'foot':
      return generateFootConfig(colors);
    default:
      return 'Configuration for this application is not yet available.';
  }
};