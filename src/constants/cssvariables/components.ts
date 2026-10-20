import { CSSComponentVariableList } from "@/types/UI"

export const CSSDialogVariables = {
  name: 'dialog',
  variables: [
    { name: 'overlay', variables: ['padding'] },
    { name: 'container', variables: ['padding', 'width', 'maxWidth', 'maxHeight'] },
    { name: 'contents', variables: ['gap'] },
    { name: 'detailsContainer', variables: ['gap'] },
    { name: 'title', variables: ['fontSize'] },
    { name: 'buttons', variables: ['gap'] }
  ]
} as CSSComponentVariableList

export const CSSDropdownVariables = {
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
} as CSSComponentVariableList

export const CSSPopoverVariables = {
  name: 'popover',
  variables: ['width', 'maxWidth', 'minWidth', 'maxHeight']
} as CSSComponentVariableList

export const CSSToastVariables = {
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
} as CSSComponentVariableList

/*
		--tooltip-font-size: var(--fixed-font-size-sm);
		--tooltip-vertical-padding: var(--unit-12px);
		--tooltip-horizontal-padding: calc(var(--tooltip-vertical-padding) * 1.25);
 */

export const CSSTooltipVariables = {
  name: 'tooltip',
  variables: ['verticalPadding', 'horizontalPadding']
} as CSSComponentVariableList