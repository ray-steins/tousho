'use client';

import { TabProps } from "@/types/Tab";
import { Tab } from "@/components/contianers/tab/Tab";
import { PrefixProvider } from "@/contexts/Prefix";
import { useEffect, useState } from "react";
import { CSSTypographySizeVariables, CSSTypographyWeightVariables } from "@/constants/cssvariables/global";
import { CSSVariable, CSSVariableList } from "@/types/UI";
import TypographyTab from "./TypographyTab";
import { retrieveCurrentVariables } from "@/lib/style";
import { calculateString } from "@/lib/utils/stringUtils";

export type TypographyPaths = 'size' | 'weight';
export type TypographyStateItem = Record<string, { value: string, step?: string } & CSSVariable>;
export type TypographyState = Record<TypographyPaths, TypographyStateItem>;

export const TypographyPathVariableLists: Record<TypographyPaths, CSSVariableList> = {
  size: CSSTypographySizeVariables,
  weight: CSSTypographyWeightVariables,
}

function appendStep(variables: CSSVariableList) {
  const regularValue = (variables.regular as CSSVariable & { value: string }).value;
  if (!regularValue) return;

  const findStep = (value: string) => {
    const transformed = value
      .replaceAll('calc', '')
      .replaceAll('(', '')
      .replaceAll(')', '')
      .replaceAll('rem', '');

    const parts = transformed.trim().split(/\s+/);
    if (parts.length !== 3) return transformed;

    const regularFontSize = regularValue.replaceAll('rem', '');

    return Math.abs(Number((calculateString(transformed) - Number(regularFontSize)).toFixed(4)));
  };

  return Object.fromEntries(
    Object.entries(variables).map(([key, value]) => {
      const cssValue = value as CSSVariable & { value: string };

      if (key === 'regular') return [key, { ...cssValue }];

      return [key, { ...cssValue, step: findStep(cssValue.value) }];
    })
  );
}

export default function Typography() {
  const [currentTypography, setCurrentTypography] = useState<TypographyState>({
    size: retrieveCurrentVariables(TypographyPathVariableLists['size'], 'value', true),
    weight: retrieveCurrentVariables(TypographyPathVariableLists['weight'], 'value', true),
  });

  useEffect(() => {
    const freshValues = {
      size: appendStep(retrieveCurrentVariables(TypographyPathVariableLists['size'], 'value')),
      weight: appendStep(retrieveCurrentVariables(TypographyPathVariableLists['weight'], 'value'))
    } as TypographyState;

    setCurrentTypography(freshValues);
  }, []);

  const TypographyTabs: TabProps = {
    label: 'Typography Tabs',
    tabs: [
      {
        name: 'Size',
        component:
          <TypographyTab 
            path='size' 
            currentTypography={currentTypography} 
            setCurrentTypography={setCurrentTypography}
          />,
        force: true
      },
      {
        name: 'Weight',
        component:
          <TypographyTab 
            path='weight' 
            currentTypography={currentTypography} 
            setCurrentTypography={setCurrentTypography}
          />,
        force: true
      }
    ]
  }

  return (
    <PrefixProvider>
      <Tab data={TypographyTabs}/>
    </PrefixProvider>
  )
}