'use client';

import { PrimaryButton } from "@/components/ui/button";
import Form from "@/components/ui/form/Form";
import { CSSSpecificComponentVariables } from "@/constants/cssvariables/components";
import { CSSGlobalVariables } from "@/constants/cssvariables/global";
import { CSSGlobalComponentVariables } from "@/constants/cssvariables/globalcomponent";
import { parseVariables } from "@/lib/style";
import { CSSVariablesList } from "@/types/UI";

import EditTab from "./tabs/EditTab";
import { TabProps } from "@/types/Tab";
import { convertCamel } from "@/lib/utils/stringUtils";
import { Tab } from "@/components/contianers/tab/Tab";

function batchParseCSSVariables (variables: CSSVariablesList) {
  return Object.fromEntries(
    Object.entries(variables).map(([k, v]) => {
      return [k, parseVariables(v)]
    })
  )
}

const ParsedCSSVariableList = {
  global: batchParseCSSVariables(CSSGlobalVariables),
  componentGlobal: batchParseCSSVariables(CSSGlobalComponentVariables),
  componentSpecific: batchParseCSSVariables(CSSSpecificComponentVariables),
}

export default function EditForm() {
  const handleExport = (_state: void, formData: FormData) => {
    console.log('exported');
  }

  const FormEditTabs: TabProps = {
    label: 'Edit Form Tabs',
    tabs: Object.entries(ParsedCSSVariableList).map(([k, v]) => {
      const convertedKey = convertCamel(k);

      return {
        name: convertedKey,
        component: <EditTab name={convertedKey} variables={v}/>,
      }
    })
  }

  return (
    <>
      <Form handleSubmit={handleExport}>
        <Form.InputSection>
          <Tab data={FormEditTabs}/>
        </Form.InputSection>
        <Form.SubmitSection>
          <PrimaryButton>Export</PrimaryButton>
        </Form.SubmitSection>
      </Form>
    </>
  )
}