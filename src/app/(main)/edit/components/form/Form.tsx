'use client';

import Form from "@/components/ui/form/Form";
import { TabProps } from "@/types/Tab";
import ColorPicker from "./tabs/color/ColorPicker";
import { Tab } from "@/components/contianers/tab/Tab";
import { PrimaryButton } from "@/components/ui/button";
import { sortPrefixMapArray } from "@/lib/utils/prefix";
import Typography from "./tabs/typography/Typography";
import { useDialogContext } from "@/components/ui/dialog/Dialog";
import { DIALOG_CONFIG } from "@/constants/dialog";
import Component from "./tabs/component/Components";

function ExportDialogContents({ json }: { json: string }) {
  return(
    <div>
      
    </div>
  )
}

export default function EditForm() {
  const { openDialog } = useDialogContext();

  const EditTabs: TabProps = {
    label: 'Edit Tabs',
    tabs: [
      {
        name: 'Colors',
        component: <ColorPicker />,
        force: true
      },
      {
        name: 'Typography',
        component: <Typography />,
        force: true
      },
      {
        name: 'Components',
        component: <Component />,
        force: true,
      }
    ]
  }

  const handleExport = (_state: void, formData: FormData) => {
    const sortedEntries = sortPrefixMapArray([...formData.entries()]);

    openDialog({
      ...DIALOG_CONFIG.exportStyle, 
      dialogContents: 
        <ExportDialogContents json={JSON.stringify(sortedEntries, null, 2)}/>
    });
  }

  return (
    <>
      <Form handleSubmit={handleExport}>
        <Form.InputSection>
          <Tab data={EditTabs}/>
        </Form.InputSection>
        <Form.SubmitSection>
          <PrimaryButton>Export</PrimaryButton>
        </Form.SubmitSection>
      </Form>
    </>
  )
}