import { CSSVariablesList, CSSPropertiesExtended } from "@/types/UI"

export const CSSSpecificComponentVariables = {
  dialog: {
    name: 'dialog',
    variables: [
      { name: 'overlay', variables: ['padding'] },
      { name: 'container', variables: ['padding', 'width', 'maxWidth', 'maxHeight'] },
      { name: 'contents', variables: ['gap'] },
      { name: 'detailsContainer', variables: ['gap'] },
      { name: 'title', variables: ['fontSize'] },
      { name: 'buttons', variables: ['gap'] }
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
            variables: ['color', 'fontSize', 'fontWeight']
          }
        ]
      }
    ]
  },
  popover: {
    name: 'popover',
    variables: ['width', 'maxWidth', 'minWidth', 'maxHeight']
  },
  toast: {
    name: 'toast',
    variables: [
      {
        name: 'viewport',
        variables: [
          'gap',
          'width',
          'maxWidth',
          'padding'
        ]
      },
      {
        name: 'title',
        variables: ['fontSize', 'fontWeight']
      },
      {
        name: 'description',
        variables: ['fontSize']
      },
      'verticalPadding',
      'horizontalPadding',
      'columnGap',
      'rowGap'
    ]
  },
  tooltip: {
    name: 'tooltip',
    variables: ['verticalPadding', 'horizontalPadding']
  },
  test: {
    name: 'test',
    variables: [
      {
        name: 'title',
        variables: ['fontSize', {
          name: 'subTitle',
          variables: ['fontWeight']
        }]
      },
      {
        name: 'description',
        variables: ['fontSize', 'fontWeight']
      }
    ]
  }
} satisfies CSSVariablesList<CSSPropertiesExtended>