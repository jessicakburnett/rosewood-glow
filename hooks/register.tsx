import type { Register, ThemeColors, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Rose and lilac by day, plum velvet and candlelight by night.
const { theme, problems } = makeColors({
  label: 'Rosewood Glow',
  roles: {
    accent: '#b0577f', // dusty rose
    pro: '#7d5aa6', // soft plum
    warning: '#c08a2e', // warm gold
    danger: '#b8443f',
    success: '#5f8a4e',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f7dbe6',
        'surface-1': '#f9e2ea',
        'surface-2': '#fae8ee',
        'text-primary': '#3a2433',
        'text-secondary': '#5e4255',
        'text-muted': '#755a6c',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f1720',
        'surface-1': '#271d29',
        'surface-2': '#2e2331',
        'surface-3': '#352a38',
        'text-primary': '#f3e6e8',
        'text-secondary': '#dcc6d2',
        'text-muted': '#b9a1b0',
      },
    },
  },
})

// The look follows the app's own light or dark setting.
//
// Message bubbles and reply cards take their exact colors per mode through the
// app's four message color names. Everything else names a design-system color
// (rose = accent, plum = pro, gold = warning), which the app works out for the
// mode showing, so one rule serves both modes.
const MESSAGES = {
  light: {
    'bg-user-message': '#f5e0e7', // halfway between rose bubble and blush linen
    'text-user-message': '#3a2433',
    'bg-assistant-message': '#ebe1f4', // lilac card
    'text-assistant-message': '#3a2433',
  },
  dark: {
    'bg-user-message': '#4a2a45', // rose plum
    'text-user-message': '#f3e6e8',
    'bg-assistant-message': '#2a1f30', // dark plum
    'text-assistant-message': '#f3e6e8',
  },
} as const

const COLORS: ThemeColors = {
  ...theme,
  inputs: {
    light: { ...theme.inputs.light, ...MESSAGES.light },
    dark: { ...theme.inputs.dark, ...MESSAGES.dark },
  },
  // Light code boxes: Horizon Bright's warm blush ground and rose and coral inks;
  // dark uses Rosé Pine's plum-black ground
  // with rose, lilac and gold. A name the app doesn't offer is ignored.
  codeTheme: { light: 'horizon-bright', dark: 'rose-pine' },
}

// The sky behind the conversation: a still picture with an exact gradient for
// each mode. The app tells the picture which mode it shows, so it switches with
// the app's light or dark setting.
const SKY = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="none">
<style>
.dark { display: none; }
@media (prefers-color-scheme: dark) {
  .light { display: none; }
  .dark { display: inline; }
}
</style>
<defs>
<linearGradient id="skyLight" x1="0.35" y1="0" x2="0.65" y2="1">
<stop offset="0" stop-color="#efc3d4"/>
<stop offset="0.45" stop-color="#dcc9ec"/>
<stop offset="0.8" stop-color="#f0dbe3"/>
<stop offset="1" stop-color="#f1d6a6"/>
</linearGradient>
<linearGradient id="skyDark" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#221a24"/>
<stop offset="0.3" stop-color="#2e2238"/>
<stop offset="0.62" stop-color="#4a2b41"/>
<stop offset="0.84" stop-color="#5a3a36"/>
<stop offset="1" stop-color="#5c4128"/>
</linearGradient>
</defs>
<rect class="light" width="1000" height="1000" fill="url(#skyLight)"/>
<rect class="dark" width="1000" height="1000" fill="url(#skyDark)"/>
</svg>`

const SCENE = 'rosewood-sky'

const BASE: ThemeSetArgs = {
  colors: COLORS,
  // Light frosted glass: the app's panels (like the strip around the message
  // box) let the sky glow through instead of sitting on it as solid blocks.
  // No tint, so each panel keeps its own color for the mode showing.
  backdrop: { scene: SCENE, glass: { blur: 24, opacity: 0.4 } },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Heading: { color: 'text-warning' }, // gold
    UserMessage: {
      backgroundColor: 'bg-user-message',
      color: 'text-user-message',
      borderColor: 'border-accent', // rose edge
      borderWidth: 1,
      radius: 18,
      paddingX: 14,
      paddingY: 10,
      shadow: { x: 0, y: 0, blur: 14, color: '#d9a84a40' }, // faint golden halo, one shade for both modes
    },
    AssistantMessage: {
      backgroundColor: 'bg-assistant-message',
      color: 'text-assistant-message',
      borderColor: 'border-pro', // lavender edge
      borderWidth: 1,
      radius: 14,
      padding: 14,
    },
    ToolUse: { color: 'text-warning', backgroundColor: 'bg-pro', radius: 8, paddingX: 8 }, // soft plum chip; 'surface-1' drew blue here
  },
}

export const register: Register = on => {
  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== SCENE) {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SKY} alt="A soft sky of rose, plum and gold" />
  })

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // An app that refuses the message styles still gets the colors and sky.
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
