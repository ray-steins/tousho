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
import { Tab } from "@/components/containers/tab/Tab";
import { PrefixMap, sortPrefixMapArray } from "@/lib/utils/prefix";
import { PrefixProvider } from "@/contexts/Prefix";
import { useDialogContext } from "@/components/ui/dialog/Dialog";
import { DIALOG_CONFIG } from "@/constants/dialog";

import style from './editForm.module.scss';
import { ToastData, useToastContext } from "@/components/ui/toast/Toast";
import { TOAST_MESSAGES } from "@/constants/toasts";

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

function ExportDialogContents({
  data
}: {
  data: Record<string, any>
}) {
  const { closeDialog } = useDialogContext();
  const { addToast } = useToastContext();

  const actionText = DIALOG_CONFIG.exportStyle.actionText;
  const json = JSON.stringify(data, null, 2);

  const toastData = {
    sucess: TOAST_MESSAGES.exportStyle.success,
    fail: TOAST_MESSAGES.exportStyle.error
  } satisfies Record<string, ToastData>;

  const handleExport = () => {
    try {
      const blob = new Blob([json], { type: 'application/json' });

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = 'style.json';

      document.body.appendChild(link);
      link.click();
      
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      closeDialog();
      addToast(toastData.sucess);
    } catch (error) {
      console.error(error);

      addToast(toastData.fail)
    }
  }

  return (
    <div className={style['export-dialog-content']}>
      <pre className={style['export-dialog-content__json-block']}>
        <p className={style['export-dialog-content__json-block__text']}>{ json }</p>
      </pre>
      <PrimaryButton style={{width: 'fit-content'}} onClick={handleExport}>{ actionText }</PrimaryButton>
    </div>
  )
}

export default function EditForm() {
  const { openDialog } = useDialogContext();

  const handleExportData = (_state: void, formData: FormData) => {
    const entries = [...formData.entries()];
    const payload = sortPrefixMapArray(entries);

    const dialogConfig = DIALOG_CONFIG.exportStyle;

    openDialog({...dialogConfig,
      dialogContents: <ExportDialogContents data={payload}/>
    })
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
      <Form handleSubmit={handleExportData}>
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