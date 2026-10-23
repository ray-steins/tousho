import { CSSVariablesList } from "@/types/UI";

export const CSSGlobalVariables = {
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
    name: 'font',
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
} satisfies CSSVariablesList