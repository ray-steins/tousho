type Field = {
  name: string,
  label?: string,
  placeholder?: string,
  type?: HTMLInputElement['type'],
} | {
  name: string,
  label?: string,
  type: 'select',
  options: []
}

type FormStructure = Field[]