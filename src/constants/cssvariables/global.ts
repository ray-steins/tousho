import { CSSVariablesList } from "@/types/UI";

export const CSSGlobalVariables = {
  color: {
    name: 'color',
    variables: [
      { name: 'background', type: 'color' },
      { name: 'backgroundContainer', type: 'color' },
      { name: 'primary', type: 'color' },
      { name: 'foreground', type: 'color' },
      { name: 'border', type: 'color' },
    ]
  },
  typography: {
    name: 'font',
    variables: [
      {
        name: 'size',
        variables: [
          { name: 'regular' },
          { name: 'step' }
        ]
      },
      {
        name: 'weight',
        variables: [
          { name: 'regular' },
          { name: 'step' }
        ]
      }
    ]
  },
  shape: {
    name: 'shape',
    variables: [
      {
        name: 'container',
        variables: [
          { name: 'dropShadow' },
          { name: 'borderRadius' }
        ]
      },
      {
        name: 'ui',
        variables: [
          {
            name: 'dropShadow',
            variables: [
              { name: 'low' },
              { name: 'medium' },
              { name: 'high' }
            ]
          }
        ]
      },
      { name: 'borderSize' }
    ]
  }
} satisfies CSSVariablesList;