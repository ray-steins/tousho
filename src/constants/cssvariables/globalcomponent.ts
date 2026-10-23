import { CSSVariablesList, CSSPropertiesExtended } from "@/types/UI"

export const CSSGlobalComponentVariables = {
  container: {
    name: 'container',
    variables: ['padding']
  },
  inputStyle: {
    name: 'inputStyle',
    variables: ['padding', 'borderRadius']
  },
  optionItem: {
    name: 'optionItem',
    variables: [
      'paddingLeft', 
      'paddingRight', 
      'verticalPadding', 
      'fontSize', 
      'color', 
      'highlightColor',
      'borderRadius'
    ]
  },
  floatingOverlay: {
    name: 'floatingOverlay',
    variables: ['padding']
  },
  button: {
    name: 'button',
    variables: [
      'paddingRatio',
      'verticalPadding',
      'borderRadius',
      'fontSize',
      'fontWeight'
    ]
  }
} satisfies CSSVariablesList<CSSPropertiesExtended>