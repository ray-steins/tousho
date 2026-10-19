'use client';

import { useEffect, useState } from "react";
import { CSSColorVariables, CSSVariable, ColorVariableName } from "@/config/variables";
import { neutralizeString } from "@/lib/utils/stringUtils";
import { retrieveCurrentVariables } from "@/lib/style";
import { usePrefix } from "@/contexts/Prefix";

type ColorState = Record<ColorVariableName, { hex: string } & CSSVariable>

function ColorInput({
  name,
  label,
  handleChange,
  id,
  ...props
}: {
  name: ColorVariableName,
  label: string,
  handleChange: (key: ColorVariableName, value: string) => void,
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
            handleChange={handleColorChange}

            value={currentColors[CSSColorKey].hex ?? '#fff'}
          />
        );
      })}  
    </>
  );
}