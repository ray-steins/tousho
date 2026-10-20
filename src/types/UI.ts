export type UIComponentSizes = 's' | 'm' | 'l';
export type ButtonVariants = 'primary' | 'ghost' | 'blank';

export type CSSPropertiesExtended = keyof CSSStyleDeclaration 
  | 'verticalPadding'
  | 'horizontalPadding'
  | 'paddingRatio'
  | 'highlightColor'

export type CSSVariablesList<K> = Record<string, CSSVariables<K>>;
export type CSSVariables<K> = {
  name: string,
  variables: (K | CSSVariables<K>)[]
};

export type ParsedCSSVariables = Record<string, {
  label: string,
} & ({ variable: string } | { variables: ParsedCSSVariablesList })>;

export type ParsedCSSVariablesList = {
  name: string,
  label: string,
  variables: ParsedCSSVariables
}