'use client';

import { Tab } from "@/components/contianers/tab/Tab";
import { Input } from "@/components/ui/input/Input";
import { usePrefix } from "@/contexts/Prefix";
import { retrieveCurrentVariableValueFlat } from "@/lib/style";
import { capitalize, convertCamel } from "@/lib/utils/stringUtils";
import { TabProps } from "@/types/Tab";
import { FlatAppendedParsedCSSVariables, ParsedCSSVariableItem, ParsedCSSVariables } from "@/types/UI";
import { useEffect, useState } from "react";

function generateComponent(
  list: ParsedCSSVariables, 
  values: FlatAppendedParsedCSSVariables,
  handleChange: (variable: string, value: string) => void,
  name?: string,
) {
  if (!('variables' in list)) return;
  const variables = Object.entries(list.variables);

  const inputs = variables.flatMap(([k, v]) => {
    if (typeof v !== 'object') return;

    if ('variable' in v) {
      const { fieldNames, rootPrefix } = usePrefix();
      const prefixKey = `${rootPrefix}${capitalize(`${name}`)}`;
      const prefix = fieldNames[prefixKey];

      return <EditInput 
        key={v.variable} 
        data={{...v, key: k, prefix}}
        values={values}
        handleChange={handleChange}
      />      
    }
  }).filter(v => v !== undefined);

  const tabs = variables.flatMap(([k, v]) => {
    if (typeof v !== 'object' || !('variables' in v)) return [];

    const label = v.label;
    const component = generateComponent(v, values, handleChange, `${name ?? ''}${capitalize(k)}`);

    return [{ name: label, component }]
  });

  return (
    <div>
      {inputs.flatMap(v => {
        const id = v.key ? `wrapper-${v.key}` : undefined;

        return (<div key={id}>{ v }</div>)
      })}
      <Tab data={{
        label: `${list.label} Variables`,
        tabs
      }}/>
    </div>
  )
}

function EditInput({
  data,
  values,
  handleChange,
  ...props
}: {
  data: {
    key: string,
    label: string,
    variable: string,
    type: string,
    prefix: string,
  },
  values: FlatAppendedParsedCSSVariables,
  handleChange: (variable: string, value: string) => void,
} & React.ComponentPropsWithoutRef<'input'>) {
  const { key, label, variable, type, prefix } = data;

  const inputName = `${prefix}${key}`;

  return (
    <>
      <Input 
        {...props}

        label={label}
        name={inputName}
        onChange={(e) => {
          handleChange(variable, e.target.value);
        }}

        value={`${values[variable]}`}

        type={type === 'number' ? 'text' : type}
      />
    </>
  )
}

export default function EditTab({
  name,
  variables
}: {
  name: string,
  variables: ParsedCSSVariableItem
}) {
  const variableValues = retrieveCurrentVariableValueFlat(variables);   
  const [values, setValues] = useState<FlatAppendedParsedCSSVariables>(variableValues);

  useEffect(() => {
    setValues(retrieveCurrentVariableValueFlat(variables));
  }, []);

  const handleValueChange = (variable: string, value: string) => {
    setValues(prev => ({ ...prev, [variable]: value }));

    document.documentElement.style.setProperty(variable, value);
  }  

  const EditTabs: TabProps = {
    label: `${name} Edit Tabs`,
    tabs: Object.entries(variables).flatMap(([k, v]) => {
      return {
        name: `${v.label}`,
        component: generateComponent(v, values, handleValueChange, k),
        force: true
      }
    })
  }

  return (
    <>
      <Tab data={EditTabs}/>
    </>
  )
}