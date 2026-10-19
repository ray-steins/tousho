export const CSSColorVariables = {
  background: {
    variable: '--color-background',
    label: 'Background'
  },
  backgroundContainer: {
    variable: '--color-background-container',
    label: 'Background Container'
  },
  primary: {
    variable: '--color-primary',
    label: 'Primary'
  },
  foreground: {
    variable: '--color-foreground',
    label: 'Foreground'
  },
  border: {
    variable: '--color-border',
    label: 'Border'
  }
} as const;

export type ColorVariableName = keyof typeof CSSColorVariables;