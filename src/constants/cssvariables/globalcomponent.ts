import { CSSVariablesList, CSSPropertiesExtended } from "@/types/UI"

export const CSSGlobalComponentVariables = {
  container: {
    name: 'container',
    variables: [
      { name: 'padding', type: 'number' }
    ]
  },
  inputStyle: {
    name: 'inputStyle',
    variables: [
      { name: 'padding', type: 'number' },
      { name: 'borderRadius', type: 'number' }
    ]
  },

  optionItem: {
    name: 'optionItem',
    variables: [
      { name: 'color', type: 'color' },
      { name: 'highlightColor', type: 'color' },
      { name: 'paddingLeft', type: 'number' },
      { name: 'paddingRight', type: 'number' },
      { name: 'verticalPadding', type: 'number' },
      { name: 'borderRadius', type: 'number' }
    ]
  },
  floatingOverlay: {
    name: 'floatingOverlay',
    variables: [
      { name: 'padding', type: 'number' }
    ]
  },
  button: {
    name: 'button',
    variables: [
      { name: 'paddingRatio', type: 'number' },
      { name: 'verticalPadding',type: 'number' },
      { name: 'borderRadius', type: 'number' },
    ]
  }
} satisfies CSSVariablesList<CSSPropertiesExtended>