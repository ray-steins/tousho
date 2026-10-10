'use client';

import { PrimaryButton } from "@/components/ui/button";
import Dropdown from "@/components/ui/dropdown/dropdown";
import { DropdownConfig } from "@/types/Dropdown";

export default function DropdownDemo() {
  const Test: DropdownConfig = {
    editGroup: {
      label: 'Edit',
      type: 'group',
      items: {
        save: {
          label: 'Save',
          action: () => console.log('Saved.')
        },
        delete: {
          label: 'Delete',
          action: () => console.log('Deleted.')
        },
        moreAction: {
          label: 'More actions',
          type: 'sub',
          items: {
            favorite: {
              label: 'Favorite',
              action: () => console.log('Added to favorites.')
            }
          }
        }
      }
    },
    checklistGroup: {
      label: 'Visibility',
      type: 'group',
      items: {
        checkbox1: {
          label: 'Show bookmarks',
          value: 'show-bookmarks',
          action: () => console.log('Show bookmarks toggled.'),
          type: 'checkbox'
        }
      }
    },
    peopleGroup: {
      label: 'People',
      type: 'group',
      items: {
        people: {
          type: 'radio-group',
          id: 'people',
          items: {
            person1: {
              label: 'John',
              value: 'john',
              action: () => console.log('Selected John.')
            },
            person2: {
              label: 'Smith',
              value: 'smith',
              action: () => console.log('Selected Smith.')
            }
          }
        }
      }
    }
  }

const DropdownItems: DropdownConfig = {
  newTab: {
    label: 'New Tab',
    action: () => { console.log('New tab created.') }
  },
  moreTools: {
    label: 'More Tools',
    type: 'sub',
    items: {
      savePage: {
        label: 'Save Page',
        action: () => { console.log('Save page activiated') }
      }
    }
  }
}

  return (
    <>
      <Dropdown config={ Test }>
        <Dropdown.Trigger>
          <PrimaryButton>Click me for a dropdown</PrimaryButton>
        </Dropdown.Trigger>
      </Dropdown>
    </>
  )
}