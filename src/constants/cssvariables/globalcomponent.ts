import { CSSVariablesList, CSSPropertiesExtended } from "@/types/UI"

export const CSSGlobalComponentVariables: CSSVariablesList<CSSPropertiesExtended> = {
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
}