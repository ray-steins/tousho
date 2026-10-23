export type UIComponentSizes = 's' | 'm' | 'l';
export type ButtonVariants = 'primary' | 'ghost' | 'blank';

export type CSSPropertiesExtended = keyof CSSStyleDeclaration 
  | 'verticalPadding'
  | 'horizontalPadding'
  | 'paddingRatio'
  | 'highlightColor'

export type CSSVariablesList<K = string> = Record<string, CSSVariables<K>>;
export type CSSVariables<K = string> = {
  name: string,
  variables: (K | CSSVariables<K>)[]
};

export type ParsedCSSVariableItem = Record<string, ParsedCSSVariables>;
export type ParsedCSSVariables = {
  label: string,
} & ({ variable: string } | { variables: ParsedCSSVariables })

export type AppendedParsedCSSVariableItemData = ParsedCSSVariableItem & { value: string };
export type AppendedParsedCSSVariableItem = {
  variables: AppendedParsedCSSVariableItemData;
};
export type AppendedParsedCSSVariables = Record<string, AppendedParsedCSSVariableItem>;