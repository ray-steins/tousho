import { CSSVariableList } from "@/types/UI";

export const CSSColorVariables = {
  background: { label: 'Background', variable: '--color-background' },
  backgroundContainer: { label: 'Background Container', variable: '--color-background-container' },
  primary: { label: 'Primary', variable: '--color-primary' },
  foreground: { label: 'Foreground', variable: '--color-foreground' },
  border: { label: 'Border', variable: '--color-border' }
} as CSSVariableList;

export const CSSTypographySizeVariables = {
  regular: { label: 'Regular', variable: '--font-size-regular' },
  extrasmall2: { label: '2x Extra Small', variable: '--font-size-xxsm' },
  extrasmall: { label: 'Extra Small', variable: '--font-size-xsm' },
  small: { label: 'Small', variable: '--font-size-sm' },
  semismall: { label: 'Semi-small', variable: '--font-size-sm' },
  medium: { label: 'Medium', variable: '--font-size-m' },
  semilarge: { label: 'Semi-large', variable: '--font-size-semi-l' },
  large: { label: 'Large', variable: '--font-size-l' },
  extralarge: { label: 'Extra Large', variable: '--font-size-xl' },
  extralarge2: { label: '2x Extra Large', variable: '--font-size-xxl' }
} as CSSVariableList;

export const CSSTypographyWeightVariables = {
  regular: { label: 'Regular', variable: '--font-weight-regular',  },
  extralight: { label: 'Extra Light', variable: '--font-weight-extra-light' },
  light: { label: 'Light', variable: '--font-weight-light' },
  semilight: { label: 'Semi-light', variable: '--font-weight-semi-light' },
  medium: { label: 'Medium', variable: '--font-weight-medium' },
  semibold: { label: 'Semi-bold', variable: '--font-weight-semi-bold' },
  bold: { label: 'Bold', variable: '--font-weight-bold',  },
  black: { label: 'Black', variable: '--font-weight-black' }
} as CSSVariableList