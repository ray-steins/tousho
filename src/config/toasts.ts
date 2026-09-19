export const TOAST_MESSAGES = {
  demo: {
    demoMessage: {
      title: 'Toast Title',
      description: `Lorem ipsum dolor sit amet`
    }
  },
  formDemo: {
    success: {
      title: 'Submission Successful',
      description: 'Form submitted sucessfuly'
    },
    fail: {
      title: 'Submission Failed',
      description: 'There was a problem submitting your form'
    }
  },
  alertDialogDemo: {
    message: {
      title: 'Alert Dialog Demo',
      description: 'Confirm successful'
    }
  },
  dialogDemo: {
    message: {
      title: 'Dialog Demo',
      description: 'Folder created sucessfuly'
    }
  }
} as const;