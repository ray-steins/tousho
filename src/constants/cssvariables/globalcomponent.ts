import { CSSComponentVariableList } from "@/types/UI"

export const CSSContainerVariables = {
  name: 'container',
  variables: [ 'padding' ]
} as CSSComponentVariableList

export const CSSInputStyleVariables = {
  name: 'input-style',
  variables: ['padding', 'borderRadius']
} as CSSComponentVariableList

export const CSSOptionItemVariables = {
  name: 'option-item',
  variables: [
    'paddingLeft', 
    'paddingRight', 
    'verticalPadding', 
    'fontSize', 
    'color', 
    'highlightColor',
    'borderRadius'
  ]
} as CSSComponentVariableList

export const CSSFloatingOverlayVariables = {
  name: 'floating-overlay',
  variables: ['padding']
} as CSSComponentVariableList

export const CSSButtonVariables = {
  name: 'button',
  variables: [
    'paddingRatio',
    'verticalPadding',
    'borderRadius',
    'fontSize',
    'fontWeight'
  ]
} as CSSComponentVariableList