export type UIComponentSizes = 's' | 'm' | 'l';
export type ButtonVariants = 'primary' | 'ghost' | 'blank';

export type CSSPropertiesExtended = keyof CSSStyleDeclaration 
  | 'verticalPadding'
  | 'horizontalPadding'
  | 'paddingRatio'
  | 'highlightColor';

export type CSSVariableType = 'color' | 'number' | 'select';

export type CSSVariablesList<K = string> = Record<string, {
  name: string,
  variables: CSSVariables<K>
}>
export type CSSVariables<K = string> = (
  | ({ name: K, type?: CSSVariableType } | { name: K, type: 'select', options: string })
  | { name: string, variables: CSSVariables<K> }
)[]

export type ParsedCSSVariableItem = Record<string, ParsedCSSVariables>;
export type ParsedCSSVariables = {
  label: string,
} & ({ variable: string, type: CSSVariableType } | { variables: ParsedCSSVariables })

export type AppendedParsedCSSVariableItem = {
  variables: Record<string, { value: string, variable: string } | AppendedParsedCSSVariableItem>;
};
export type AppendedParsedCSSVariables = Record<string, AppendedParsedCSSVariableItem>;
export type FlatAppendedParsedCSSVariables = Record<string, string>