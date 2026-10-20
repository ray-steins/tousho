import { CSSComponentVariableList, CSSVariable, CSSVariableList, ParsedCSSComponentVariableList } from "@/types/UI";
import { capitalize, convertCamel } from "./utils/stringUtils";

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

export function parseComponentVariables(list: CSSComponentVariableList, name?: string): ParsedCSSComponentVariableList {
  const listName = name ?? list.name;

  const variables = Object.fromEntries(
    list.variables.map((v, _) => {
      if (typeof v === 'object') {
        const name = `${listName}${capitalize(v.name)}`
        const vars = parseComponentVariables(v, name);
        
        return [name, {
          label: convertCamel(v.name),
          variables: { ...vars }
        }]
      } else {
        const label = convertCamel(v as string);
        const variable = `--${convertCamel(listName, 'dash')}-${convertCamel(v as string, 'dash')}`

        return [v, { label, variable }]
      }
    })
  );

  return variables;
}