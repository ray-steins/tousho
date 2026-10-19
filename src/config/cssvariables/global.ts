export type CSSVariable = {
  variable: string,
  label: string
}

export type CSSVariableList = Record<string, CSSVariable>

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
} as CSSVariableList;

export const CSSTypographySizeVariables = {
  regular: {
    variable: '--font-size-regular',
    label: 'Regular'
  },
  extrasmall2: {
    variable: '--font-size-xxsm',
    label: '2x Extra Small'
  },
  extrasmall: {
    variable: '--font-size-xsm',
    label: 'Extra Small'
  },
  small: {
    variable: '--font-size-sm',
    label: 'Small'
  },
  semismall: {
    variable: '--font-size-sm',
    label: 'Semi-small'
  },
  medium: {
    variable: '--font-size-m',
    label: 'Medium'
  },
  semilarge: {
    variable: '--font-size-semi-l',
    label: 'Semi-large'
  },
  large: {
    variable: '--font-size-l',
    label: 'Large'
  },
  extralarge: {
    variable: '--font-size-xl',
    label: 'Extra Large'
  },
  extralarge2: {
    variable: '--font-size-xxl',
    label: '2x Extra Large'
  },
} as CSSVariableList;

export const CSSTypographyWeightVariables = {
  regular: {
    variable: '--font-weight-regular',
    label: 'Regular'
  },
  extralight: {
    variable: '--font-weight-extra-light',
    label: 'Extra Light'
  },
  light: {
    variable: '--font-weight-light',
    label: 'Light'
  },
  semilight: {
    variable: '--font-weight-semi-light',
    label: 'Semi-light'
  },
  medium: {
    variable: '--font-weight-medium',
    label: 'Medium'
  },
  semibold: {
    variable: '--font-weight-semi-bold',
    label: 'Semi-bold'
  },
  bold: {
    variable: '--font-weight-bold',
    label: 'Bold'
  },
  black: {
    variable: '--font-weight-black',
    label: 'Black'
  }
} as CSSVariableList