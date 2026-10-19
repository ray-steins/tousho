'use client';

import Form from "@/components/ui/form/Form";
import { TabProps } from "@/types/Tab";
import ColorPicker from "./tabs/color/ColorPicker";
import { Tab } from "@/components/contianers/tab/Tab";
import { PrimaryButton } from "@/components/ui/button";
import { generateFieldNames, sortPrefixMapArray } from "@/lib/utils/prefix";
import { globalPrefixes } from "@/lib/theme";

export default function EditForm() {
  const generatedPrefixes = generateFieldNames(globalPrefixes);
  const inputPrefixes = {
    color: generatedPrefixes.globalColor
  }

  const EditTabs: TabProps = {
    label: 'Edit Tabs',
    tabs: [
      {
        name: 'Colors',
        component: <ColorPicker prefix={inputPrefixes.color} />
      }
    ]
  }

  const handleExport = (_state: void, formData: FormData) => {
    const sortedEntries = sortPrefixMapArray([...formData.entries()]);

    console.log(sortedEntries)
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