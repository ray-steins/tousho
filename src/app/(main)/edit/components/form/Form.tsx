'use client';

import { PrimaryButton } from "@/components/ui/button";
import Form from "@/components/ui/form/Form";
import { CSSSpecificComponentVariables } from "@/constants/cssvariables/components";
import { CSSGlobalVariables } from "@/constants/cssvariables/global";
import { CSSGlobalComponentVariables } from "@/constants/cssvariables/globalcomponent";
import { parseVariables } from "@/lib/style";
import { CSSVariablesList, ParsedCSSVariableItem, ParsedCSSVariables } from "@/types/UI";

import EditTab from "./tabs/EditTab";
import { TabProps } from "@/types/Tab";
import { convertCamel } from "@/lib/utils/stringUtils";
import { Tab } from "@/components/contianers/tab/Tab";
import { generateFieldNames, PrefixMap, sortPrefixMapArray } from "@/lib/utils/prefix";
import { PrefixProvider } from "@/contexts/Prefix";

function batchParseCSSVariables (variables: CSSVariablesList) {
  return Object.fromEntries(
    Object.entries(variables).map(([k, v]) => {
      return [k, parseVariables({ list: v.variables, name: v.name })]
    })
  )
}

function generateVariableListPrefixmap(prefix: string, list: ParsedCSSVariableItem | ParsedCSSVariables): PrefixMap {
  const generateSubprefixes = (list: ParsedCSSVariableItem | ParsedCSSVariables): PrefixMap => {
    return Object.fromEntries(
      Object.entries(list).map(([k, v]) => {
        if (typeof v !== 'object' || !('variables' in v)) return [];

        return [k, {
          prefix: k,
          subprefixes: generateSubprefixes(v.variables)
        }]
      })
    );
  }

  return {
    [prefix]: {
      prefix,
      subprefixes: generateSubprefixes(list)
    }
  }
}

const ParsedCSSVariableList = {
  global: batchParseCSSVariables(CSSGlobalVariables),
  componentGlobal: batchParseCSSVariables(CSSGlobalComponentVariables),
  componentSpecific: batchParseCSSVariables(CSSSpecificComponentVariables),
} satisfies Record<string, ParsedCSSVariableItem>

export const ParsedCSSVariablesPrefixMap = Object.fromEntries(
  Object.entries(ParsedCSSVariableList).map(([k, v]) => {
    return [k, generateVariableListPrefixmap(k, v)]
  })
) as Record<(keyof typeof ParsedCSSVariableList), PrefixMap>;

export default function EditForm() {
  const handleExport = (_state: void, formData: FormData) => {
    const entries = [...formData.entries()];
    const payload = sortPrefixMapArray(entries);

    console.log(payload);

    console.log('exported');
  };

  const FormEditTabs: TabProps = {
    label: 'Edit Form Tabs',
    tabs: (Object.keys(ParsedCSSVariableList) as Array<keyof typeof ParsedCSSVariableList>).map((k) => {
      const v = ParsedCSSVariableList[k];
      const convertedKey = convertCamel(k);

      return {
        name: convertedKey,
        component: (
          <PrefixProvider prefixMap={ParsedCSSVariablesPrefixMap[k]}>
            <EditTab name={convertedKey} variables={v}/>            
          </PrefixProvider>
        ),
        force: true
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