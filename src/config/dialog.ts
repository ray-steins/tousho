import { DialogConfig } from "@/types/Dialog";

export const ALERT_DIALOG_CONFIG = {
  demoAlertDialog: {
    title: 'Alert Dialog',
    description: 'This is an alert dialog component, it is a function-driven component instead of a wrapper.',
    cancelText: 'Cancel',
    actionText: 'Confirm'
  }
} satisfies Record<string, DialogConfig>;

export const DIALOG_CONFIG = {
  demoDialog: {
    title: 'Create Folder',
    description: 'Enter a name to create a new folder',
    cancelText: 'Cancel',
    actionText: 'Create'
  }
} as const