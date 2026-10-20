'use client';

import { useEffect, useState } from "react";
import { CSSColorVariables } from "@/constants/cssvariables/global";
import { CSSVariable } from "@/types/UI";
import { neutralizeString } from "@/lib/utils/stringUtils";
import { retrieveCurrentVariables } from "@/lib/style";
import { PrefixProvider, usePrefix } from "@/contexts/Prefix";

type ColorState = Record<string, { hex: string } & CSSVariable>

function ColorInput({
  name,
  label,
  handleChange,
  id,
  ...props
}: {
  name: string,
  label: string,
  handleChange: (key: string, value: string) => void,
} & React.ComponentPropsWithoutRef<'input'>) {
  const { fieldNames } = usePrefix();
  const prefix = fieldNames.globalColor;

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

export default function ColorPicker() {
  const [currentColors, setCurrentColors] = useState<ColorState>(retrieveCurrentVariables(CSSColorVariables, 'hex', true) as ColorState);

  useEffect(() => {
    const freshColors = retrieveCurrentVariables(CSSColorVariables, 'hex') as ColorState;

    setCurrentColors(freshColors);
  }, []);

  const handleColorChange = (key: string, value: string) => {
    const variable = currentColors[key].variable;

    setCurrentColors((prev) => ({
      ...prev,
      [key]: { ...prev[key], hex: value }
    }));

    document.documentElement.style.setProperty(variable, value);
  };

  return (
    <PrefixProvider>
      {(Object.entries(CSSColorVariables)).map(([key, value]) => {
        const CSSColorKey = key as string;

        return (
          <ColorInput 
            key={key}
            
            label={value.label}
            name={CSSColorKey}
            handleChange={handleColorChange}

            value={currentColors[CSSColorKey].hex ?? '#fff'}
          />
        );
      })}  
    </PrefixProvider>
  );
}