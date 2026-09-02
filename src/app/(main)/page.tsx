import { Tab, TabProps } from "@/components/contianers/tab/Tab";
import { BlankButton, GhostButton, PrimaryButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input/Input";
import { TestPopover } from "@/components/ui/popover/Popover";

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
        <Input label="Password" required/>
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

  return (
    <>
      <div style={{
        display: 'flex',
        gap: 'var(--unit-16px)',
        padding: 'var(--unit-16px)'
      }}>
        <TestPopover trigger={<PrimaryButton>Primary</PrimaryButton>}>
          <div>
            <h3>Primary Button</h3>
          </div>
        </TestPopover>
        <TestPopover trigger={<GhostButton>Ghost</GhostButton>}>
          <div>
            <h3>Ghost Button</h3>
          </div>
        </TestPopover>
        <TestPopover trigger={<BlankButton>Blank</BlankButton>}>
          <div>
            <h3>Blank Button</h3>
          </div>
        </TestPopover> 
      </div>
      <div
        style={{
          width: '500px',
          padding: 'var(--unit-16px)'
        }}
      >
        <Tab data={TabData}/>
      </div>
    </>
  )
}