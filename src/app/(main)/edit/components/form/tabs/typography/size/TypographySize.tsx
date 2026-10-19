'use client';

import { useEffect, useState } from "react";

import { CSSTypographyVariables, CSSVariable, TypographyVariableName } from "@/config/variables";
import { retrieveCurrentVariables } from "@/lib/style";
import { calculateString } from "@/lib/utils/stringUtils";
import { Input } from "@/components/ui/input/Input";
import { usePrefix } from "@/contexts/Prefix";

type TypographyState = Record<TypographyVariableName, { size: string, step?: string } & CSSVariable>

function findStep(value: string, regularFontsize: string) {
  const transformed = value
  .replaceAll('calc', '')
  .replaceAll('(', '')
  .replaceAll(')', '')
  .replaceAll('rem', '')

  const parts = transformed.trim().split(/\s+/);
  if (parts.length !== 3) return transformed;

  const regularFontSize = regularFontsize.replaceAll('rem', '');

  return Math.abs(calculateString(transformed) - Number(regularFontSize)).toFixed(3);
}

function TypographyInput({
  name,
  label,
  handleChange,
  ...props
}: {
  name: TypographyVariableName
  label: string,
  handleChange: (key: TypographyVariableName, value: string) => void
} & React.ComponentPropsWithoutRef<'input'>) {
  const { fieldNames } = usePrefix();
  const prefix = fieldNames.globalTypographySize;

  return (
    <>
      <Input 
        {...props}

        name={`${prefix}${name}`}
        onChange={(e) => {
          const value = e.target.value;
          handleChange(name, value);

          props.onChange?.(e);
        }}
        label={label}
      />
    </>
  )
}

export default function TypographySize() {
  const [typography, setCurrentTypography] = useState<TypographyState>(retrieveCurrentVariables(CSSTypographyVariables, 'size', true) as TypographyState);

  console.log(retrieveCurrentVariables(CSSTypographyVariables, 'size'));

  useEffect(() => {
    const freshValues = retrieveCurrentVariables(CSSTypographyVariables, 'size');
    const regularFontSize = freshValues.regular.size;

    const appended = Object.fromEntries(
      Object.entries(freshValues).map(([key, value]) => {
        if (key === 'regular') return [key, { ...value }];

        return [key, {...value, step: findStep(value.size, regularFontSize)}];
      })
    );

    setCurrentTypography(appended as TypographyState);
  }, []);

  const handleChange = (key: TypographyVariableName, value: string) => {
    const variable = typography[key].variable;
    const regularFontSize = typography.regular.size.replaceAll('rem', '');

    if (key === 'regular') {
      const size = `${value}rem`

      setCurrentTypography((prev) => {
        const { step, ...rest } = prev[key] || {};  

        return {
          ...prev, [key]: { ...rest, size }          
        }
      });

      document.documentElement.style.setProperty(variable, size);
    } else {
      setCurrentTypography((prev) => ({
        ...prev,
        [key]: { ...prev[key], step: value }
      }));    

      document.documentElement.style.setProperty(variable, `calc(${regularFontSize} + ${value})`);
    }
  }

  return (
    <>
      {Object.entries(CSSTypographyVariables).map(([key, value]) => {
        const CSSTypographyKey = key as TypographyVariableName;
        const inputValue = key === 'regular'
          ? typography[CSSTypographyKey].size.replaceAll('rem', '')
          : typography[CSSTypographyKey].step ?? '';

        return (
          <TypographyInput
            key={key}

            name={CSSTypographyKey}
            label={value.label}
            handleChange={handleChange}

            value={inputValue}
          />
        )
      })}
    </>
  )
}