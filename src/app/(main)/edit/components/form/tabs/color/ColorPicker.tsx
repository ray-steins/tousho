'use client';

import { useEffect, useState } from "react";
import { CSSColorVariables, ColorVariableName } from "@/config/variables";
import { neutralizeString } from "@/lib/utils/stringUtils";

type ColorState = Record<ColorVariableName, { hex: string, variable: string, label: string }>

function getCurrentColor(variable: string) {
  return window.getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
}

function ColorInput({
  name,
  prefix,
  label,
  handleChange,
  id,
  ...props
}: {
  name: ColorVariableName,
  label: string,
  handleChange: (variable: ColorVariableName, value: string) => void,
} & React.ComponentPropsWithoutRef<'input'>) {
  const generatedId = id ?? neutralizeString(name);

  return (
    <>
      <label htmlFor={generatedId}>{ label }</label>
      <input
        {...props}

        name={`${prefix}${name}`}
        onChange={(e) => {
          const value = e.target.value;
          handleChange(name, value);

          props.onChange?.(e);
        }}

        type='color'
      />
    </>

  );
}

export default function ColorPicker({ prefix }: { prefix: string }) {
  const [currentColors, setCurrentColors] = useState<ColorState>(
    Object.fromEntries(
      Object.entries(CSSColorVariables).map(([key, value]) => [key,
        {
          label: value.label,
          variable: value.variable,
          hex: ''
        }
      ])
    ) as ColorState
  );

  useEffect(() => {
    const freshColors = Object.fromEntries(
      Object.entries(CSSColorVariables).map(([key, value]) => {
        const hex = getCurrentColor(value.variable);
        
        return [key, {
          label: value.label,
          variable: value.variable,
          hex
        }
      ]})
    ) as ColorState

    setCurrentColors(freshColors);
  }, []);

  const handleColorChange = (key: ColorVariableName, value: string) => {
    const variable = currentColors[key].variable;

    setCurrentColors((prev) => ({
      ...prev,
      [key]: { ...prev[key], hex: value }
    }));

    document.documentElement.style.setProperty(variable, value);
  };

  return (
    <>
      {(Object.entries(CSSColorVariables)).map(([key, value]) => {
        const CSSColorKey = key as ColorVariableName;

        return (
          <ColorInput 
            key={key}
            
            label={value.label}
            name={CSSColorKey}
            prefix={prefix}
            handleChange={handleColorChange}

            value={currentColors[CSSColorKey].hex ?? '#fff'}
          />
        );
      })}  
    </>
  );
}