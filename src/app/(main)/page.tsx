import { Tab, TabProps } from "@/components/contianers/tab/Tab";
import { BlankButton, GhostButton, PrimaryButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input/Input";
import { Popover } from "@/components/ui/popover/Popover";
import Select, { GroupedSelectOption } from "@/components/ui/select/Select";

import ToastDemo from "./demos/ToastDemo";
import FormDemo from "./demos/Form";
import AlertDialogDemo from "./demos/AlertDialog";
import DialogDemo from "./demos/Dialog";
import Tooltip from "@/components/ui/tooltip/tooltip";
import DropdownDemo from "./demos/Dropdown";

export default function MainPage() {
  const Tab1 = () => (
    <>
      <div style={{padding: 'var(--unit-16px)'}}>
        <Input label="Name" required/>
        <Input label="Email" type="email" required/>
      </div>
    </>
  )
  const Tab2 = () => (
    <>
      <div style={{padding: 'var(--unit-16px)'}}>
        <Input label="Password" type='password' required/>
      </div>   
    </>
  )

  const TabData: TabProps = {
    account: {
      label: 'account',
      data: [
        {
          name: 'Point 1',
          component: <Tab1 />,
          force: true,
        },
        {
          name: 'Point 2',
          component: <Tab2 />,
          force: true,
        }
      ]
    }
  }

  const SelectData: GroupedSelectOption = {
    'Group 1': [
      {
        label: 'Option 1',
        value: 'option-1',
      },
      {
        label: 'Option 2',
        value: 'option-2'
      }
    ],
    'Group 2': [
      {
        label: 'Option 3',
        value: 'option-3'
      },
      {
        label: 'Option 4',
        value: 'option-4'
      }
    ]
  }

  const SelectTrigger = {
    label: 'Characters',
    placeholder: 'Select an option...'
  }

  return (
    <div style={{
      padding: 'var(--unit-16px)'
    }}>
      <div style={{
        display: 'flex',
        gap: 'var(--unit-16px)',
      }}>
        <Popover trigger={
          <Tooltip text='Primary Button'>
            <PrimaryButton>Primary</PrimaryButton>
          </Tooltip>
        }>
          <div>
            <h4>Primary Button</h4>
            <p>
              the most prominent, high-emphasis interactive elements used in user interfaces to guide users toward the main action on a page
            </p>
          </div>
        </Popover>
        <Popover trigger={
          <Tooltip text='Ghost Button'>
            <GhostButton>Ghost</GhostButton>
          </Tooltip>
        }>
          <div>
            <h4>Ghost Button</h4>
            <p>
              transparent, minimalist user interface elements defined by a thin outer border and plain text inside, featuring no solid background fill
            </p>
          </div>
        </Popover>
        <Popover trigger={
          <Tooltip text='Blank Button'>
            <BlankButton>Blank</BlankButton>
          </Tooltip>
        }>
          <div>
            <h4>Blank Button</h4>
            <p>
              low-emphasis, clickable text labels without a background fill or border used for secondary actions
            </p>
          </div>
        </Popover> 
      </div>
      <div
        style={{
          width: '500px',
        }}
      >
        <Tab data={TabData}/>
      </div>
      <div>
        <Select 
          trigger={SelectTrigger} 
          data={SelectData}
        />
      </div>
      <ToastDemo />
      <FormDemo />
      <AlertDialogDemo />
      <DialogDemo />
      <DropdownDemo />
    </div>
  )
}