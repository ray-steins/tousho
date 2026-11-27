'use client';

import { PrimaryButton } from "@/components/ui/button";
import ComponentShowcase from "./components/showcase/Showcase";
import PopoverDemo from "./demoComponents/Popover";
import { neutralizeString } from "@/lib/utils/stringUtils";
import AlertDialogDemo from "./demoComponents/AlertDialog";
import DialogDemo from "./demoComponents/Dialog";
import DropdownDemo from "./demoComponents/Dropdown";

import style from './demo.module.scss';
import SnackbarDemo from "./demoComponents/Snackbar";
import ToastDemo from "./demoComponents/ToastDemo";

const DemoComponentsRegistry: {
  title: string,
  description?: string,
  component: React.ReactNode
}[] = [
  {
    title: 'Popover',
    description: "a temporary, non-modal overlay container that floats above an interface near the element that triggered it",
    component: <PopoverDemo />
  },
  {
    title: 'Alert Dialog',
    description: "a modal pop-up window that interrupts a user's workflow to deliver urgent information or require a decision before continuing",
    component: <AlertDialogDemo />
  },
  {
    title: 'Dialog',
    description: "interface windows or overlays that appear above a screen to show information, ask a question, or collect user input",
    component: <DialogDemo />
  },
  {
    title: 'Dropdown',
    description: "interactive interface elements that hide a list of options until a user clicks, taps, or hovers over a trigger control",
    component: <DropdownDemo />
  },
  {
    title: 'Snackbar',
    description: "brief, temporary notification bars, usually shown at the bottom of a screen, that give lightweight feedback on an app process without interrupting what the user is doing",
    component: <SnackbarDemo />
  },
  {
    title: 'Toast',
    description: "a brief, non-intrusive pop-up notification that provides quick feedback about an action or system status and automatically disappears after a few seconds",
    component: <ToastDemo />
  },  
]

export default function Demo() {
  return (
    <div className={style['showcase-grid']}>
      {DemoComponentsRegistry.map((item, i) => {
        return (
          <ComponentShowcase
            key={`${neutralizeString(item.title)}-${i}`}

            title={item.title}
            description={item.description}
          >
            { item.component }
          </ComponentShowcase>
        )
      })}
    </div>
  )
}