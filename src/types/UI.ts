export type UIComponentSizes = 's' | 'm' | 'l';
export type ButtonVariants = 'primary' | 'ghost' | 'blank';

export type CSSPropertiesExtended = keyof CSSStyleDeclaration 
  | 'verticalPadding'
  | 'horizontalPadding'
  | 'paddingRatio'
  | 'highlightColor'

export type CSSVariable = {
  variable: string,
  label: string
};

export type CSSVariableList = Record<string, CSSVariable>;
export type CSSComponentVariableList = {
  name: string,
  variables: CSSPropertiesExtended[] | CSSComponentVariableList[];
};

export type ParsedCSSComponentVariableList = Record<string, {
  label: string,
} & ({ variable: string } | { variables: ParsedCSSComponentVariableList })>;