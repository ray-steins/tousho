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
          { name: 'regular', type: 'number' },
          { name: 'step', type: 'number' }
        ]
      },
      {
        name: 'weight',
        variables: [
          { name: 'regular', type: 'number' },
          { name: 'step', type: 'number' }
        ]
      }
    ]
  }
} satisfies CSSVariablesList;