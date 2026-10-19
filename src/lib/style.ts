import { CSSVariable, CSSVariableList } from "@/config/cssvariables/global";

export function getVariable(variable: string) {
  return window.getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
}

/**
 * @param record 
 * The CSS variable list object that will be used as a basis to retrieve the values
 * @param toAppend
 * The extra key to be appended to the returned values (ex. hex, size), since these are not stored in the CSS variable lists
 * @param blank
 * If set to true, the appended value will be set to an empty string
 */
export function retrieveCurrentVariables<K extends string>(
  record: CSSVariableList, 
  toAppend?: K, 
  blank?: boolean
): Record<string, CSSVariable & Record<K, string>> {
  return Object.fromEntries(
    Object.entries(record).map(([key, value]) => {
      if (blank) return [key, {...value, [toAppend as string]: ''}];

      const valueToAppend = getVariable(value.variable);

      return [key, { ...value, [toAppend as string]: valueToAppend }];      
    })  
  ) as Record<string, CSSVariable & Record<K, string>>;
}