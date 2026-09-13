export type DialogConfig = {
  title: React.ReactNode,
  description: React.ReactNode,
  cancelText?: string,
  actionText?: string,
}

export const ALERT_DIALOG_CONFIG = {
  demoDialog: {
    title: 'Alert Dialog',
    description: 'This is an alert dialog component, it is a function-driven component instead of a wrapper.',
    cancelText: 'Cancel',
    actionText: 'Confirm'
  }
} satisfies Record<string, DialogConfig>;

export const DIALOG_CONFIG = {

} as const