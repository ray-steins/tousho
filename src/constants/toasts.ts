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
  }
} as const;