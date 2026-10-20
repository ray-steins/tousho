import { CSSVariablesList } from "@/types/UI";

export const CSSGlobalVariables: CSSVariablesList<string> = {
  color: {
    name: 'color',
    variables: [
      'background',
      'backgroundContainer',
      'primary',
      'foreground',
      'border'
    ]
  },
  typography: {
    name: 'typography',
    variables: [
      {
        name: 'size',
        variables: ['xxsm', 'xsm', 'sm', 'semi-sm', 'm', 'regular', 'semi-l', 'l', 'xl', 'xxl']
      },
      {
        name: 'weight',
        variables: [
          'extraLight',
          'light',
          'semi-light',
          'medium',
          'regular',
          'semi-bold',
          'bold',
          'black'
        ]
      }
    ]
  }
}