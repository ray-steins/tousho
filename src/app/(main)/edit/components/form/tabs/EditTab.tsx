'use client';

import { Tab } from "@/components/contianers/tab/Tab";
import { Input } from "@/components/ui/input/Input";
import { neutralizeString } from "@/lib/utils/stringUtils";
import { TabProps } from "@/types/Tab";
import { ParsedCSSVariableItem, ParsedCSSVariables } from "@/types/UI";

export default function EditTab({
  name,
  variables
}: {
  name: string,
  variables: ParsedCSSVariableItem
}) {
  const generateComponent = (list: ParsedCSSVariables) => {
    if (!('variables' in list)) return;

    const variables = Object.values(list.variables);

    const inputs = variables.flatMap(v => {
      if (typeof v !== 'object') return;

      if ('variable' in v) return <Input key={neutralizeString(v.label)} label={v.label} />
    }).filter(v => v !== undefined);

    const tabs = variables.flatMap(v => {
      if (typeof v !== 'object' || !('variables' in v)) return [];

      const name = v.label;
      const component = generateComponent(v);

      return [{ name, component }]
    });

    return (
      <div>
        {inputs.flatMap(v => {
          return (<div>{ v }</div>)
        })}
        <Tab data={{
          label: `${list.label} Variables`,
          tabs
        }}/>
      </div>
    )
  }

  const EditTabs: TabProps = {
    label: `${name} Edit Tabs`,
    tabs: Object.entries(variables).flatMap(([k, v]) => {
      return {
        name: `${v.label}`,
        component: generateComponent(v),
      }
    })
  }

  return (
    <>
      <Tab data={EditTabs}/>
    </>
  )
}