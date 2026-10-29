import { CSSVariablesList, CSSPropertiesExtended } from "@/types/UI"

export const CSSSpecificComponentVariables = {
  dialog: {
    name: 'dialog',
    variables: [
      {name: 'overlay', variables: [
        { name: 'padding', type: 'number' }
      ]},
      {name: 'container', variables: [
        { name: 'padding', type: 'number' },
        { name: 'width', type: 'number' },
        { name: 'maxWidth', type: 'number' },
        { name: 'maxHeight', type: 'number' }
      ]},
      {name: 'contents', variables: [
        { name: 'gap', type: 'number' }
      ]},
      {name: 'detailsContainer', variables: [
        { name: 'gap', type: 'number' }
      ]},
      {name: 'buttons', variables: [
        { name: 'gap', type: 'number' }
      ]}
    ]
  },
  dropdown: {
    name: 'dropdown',
    variables: [
      {
        name: 'group',
        variables: [
          {
            name: 'label',
            variables: [
              { name: 'color', type: 'color' }
            ]
          }
        ]
      }
    ]
  },
  popover: {
    name: 'popover',
    variables: [
      { name: 'width', type: 'number' },
      { name: 'minWidth', type: 'number' },
      { name: 'maxWidth', type: 'number' },
      { name: 'maxHeight', type: 'number' }
    ]
  },
  toast: {
    name: 'toast',
    variables: [
      {
        name: 'viewport',
        variables: [
          { name: 'gap', type: 'number' },
          { name: 'width', type: 'number' },
          { name: 'maxWidth', type: 'number' },
          { name: 'padding', type: 'number' }
        ]
      },
      { name: 'verticalPadding', type: 'number' },
      { name: 'horizontalPadding', type: 'number' },
      { name: 'columnGap', type: 'number' },
      { name: 'rowGap', type: 'number' },
    ]
  },
  tooltip: {
    name: 'tooltip',
    variables: [
      { name: 'verticalPadding', type: 'number' },
      { name: 'horizontalPadding', type: 'number' }
    ]
  }
} satisfies CSSVariablesList<CSSPropertiesExtended>