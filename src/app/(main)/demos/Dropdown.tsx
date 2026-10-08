'use client';

import { PrimaryButton } from "@/components/ui/button";
import Dropdown, { useDropdownContext } from "@/components/ui/dropdown/dropdown";
import { DropdownConfig } from "@/components/ui/dropdown/dropdown";

export default function DropdownDemo() {
  const { openDropdown } = useDropdownContext();
  
  const DropdownItems: DropdownConfig = {
    newTab: {
      label: 'New Tab',
      action: () => { console.log('New tab created.') }
    },
    moreTools: {
      label: 'More Tools',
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
      <PrimaryButton
        onClick={() => openDropdown(DropdownItems)}
      >
        Click me for a dropdown!
      </PrimaryButton>
    </>
  )
}