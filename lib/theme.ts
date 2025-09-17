export const theme = {
  colors: {
    // Brand colors
    primary: {
      cyan: "#00E5FF",
      purple: "#7C4DFF",
    },
    background: {
      dark: "#0B0F14",
    },
    // Color with opacity utilities
    cyan: {
      5: "rgba(0, 229, 255, 0.05)",
      10: "rgba(0, 229, 255, 0.1)",
      20: "rgba(0, 229, 255, 0.2)",
      30: "rgba(0, 229, 255, 0.3)",
      40: "rgba(0, 229, 255, 0.4)",
      50: "rgba(0, 229, 255, 0.5)",
      60: "rgba(0, 229, 255, 0.6)",
      80: "rgba(0, 229, 255, 0.8)",
    },
    purple: {
      5: "rgba(124, 77, 255, 0.05)",
      8: "rgba(124, 77, 255, 0.08)",
      10: "rgba(124, 77, 255, 0.1)",
      30: "rgba(124, 77, 255, 0.3)",
      40: "rgba(124, 77, 255, 0.4)",
      60: "rgba(124, 77, 255, 0.6)",
    },
    white: {
      5: "rgba(255, 255, 255, 0.05)",
      10: "rgba(255, 255, 255, 0.1)",
      40: "rgba(255, 255, 255, 0.4)",
    },
  },
  shadows: {
    glow: {
      cyan: "0 0 20px rgba(0, 229, 255, 0.3), 0 0 40px rgba(0, 229, 255, 0.1)",
      purple: "0 0 20px rgba(124, 77, 255, 0.3), 0 0 40px rgba(124, 77, 255, 0.1)",
      cyanHover:
        "0 0 30px rgba(0, 229, 255, 0.4), 0 0 60px rgba(0, 229, 255, 0.2), inset 0 0 20px rgba(0, 229, 255, 0.1)",
      cyanMotion: "0 0 20px rgba(0,229,255,0.4)",
    },
    text: {
      cyan: "0 0 10px rgba(0, 229, 255, 0.5)",
      purple: "0 0 10px rgba(124, 77, 255, 0.5)",
    },
  },
  gradients: {
    primary: "linear-gradient(to right, #00E5FF, #7C4DFF)",
    primarySubtle: "linear-gradient(to right, rgba(0, 229, 255, 0.1), rgba(124, 77, 255, 0.1))",
    primaryBackground: "linear-gradient(to right, rgba(0, 229, 255, 0.2), rgba(124, 77, 255, 0.2))",
  },
  radius: {
    card: "1rem", // rounded-2xl
    icon: "0.75rem", // rounded-xl
    full: "9999px", // rounded-full
  },
  spacing: {
    cardPadding: "1.5rem", // p-6
    largePadding: "2rem", // p-8
    iconSize: "3rem", // w-12 h-12
    iconSmall: "1.5rem", // w-6 h-6
  },
} as const

// CSS custom properties for use in Tailwind
export const cssVariables = `
  :root {
    --color-primary-cyan: ${theme.colors.primary.cyan};
    --color-primary-purple: ${theme.colors.primary.purple};
    --color-background-dark: ${theme.colors.background.dark};
    --shadow-glow-cyan: ${theme.shadows.glow.cyan};
    --shadow-glow-purple: ${theme.shadows.glow.purple};
    --shadow-glow-cyan-hover: ${theme.shadows.glow.cyanHover};
    --text-glow-cyan: ${theme.shadows.text.cyan};
    --text-glow-purple: ${theme.shadows.text.purple};
    --gradient-primary: ${theme.gradients.primary};
    --gradient-primary-subtle: ${theme.gradients.primarySubtle};
    --gradient-primary-background: ${theme.gradients.primaryBackground};
  }
`
