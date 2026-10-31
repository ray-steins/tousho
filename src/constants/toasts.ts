export const TOAST_MESSAGES = {
  demo: {
    demoMessage: {
      title: 'Toast Title',
      content: `Lorem ipsum dolor sit amet`
    }
  },
  formDemo: {
    success: {
      title: 'Submission Successful',
      content: 'Form submitted sucessfuly'
    },
    fail: {
      title: 'Submission Failed',
      content: 'There was a problem submitting your form'
    }
  },
  alertDialogDemo: {
    message: {
      title: 'Alert Dialog Demo',
      content: 'Confirm successful'
    }
  },
  dialogDemo: {
    message: {
      title: 'Dialog Demo',
      content: 'Folder created sucessfuly'
    }
  },
  exportStyle: {
    success: {
      title: 'Export sucessful',
      content: 'Your style has been sucessfuly exported'
    },
    error: {
      title: 'Export failed',
      content: 'There was a problem exporting your style'
    }
  }
} as const;