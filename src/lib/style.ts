import { CSSVariables, ParsedCSSVariables, ParsedCSSVariablesList } from "@/types/UI";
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
  record: CSSVariables<string> | ParsedCSSVariables, 
  toAppend?: K, 
  blank?: boolean
): Record<string, CSSVariables<string> & Record<K, string>> {
  return Object.fromEntries(
    Object.entries(record).map(([key, value]) => {
      if (!('variable' in value)) {
        retrieveCurrentVariables(value.variables, toAppend, blank)
      }

      const valueToAppend = blank ? '' : 'variable' in value ? getVariable(value.variable) : '';

      return [key, { ...value, [toAppend as string]: valueToAppend }];      
    })  
  ) as Record<string, CSSVariables<string> & Record<K, string>>;
}

export function parseComponentVariables(list: CSSVariables<string>): ParsedCSSVariablesList {
  const parse = (list: CSSVariables<string>, name?: string): ParsedCSSVariables => {
    const listName = name ?? list.name;

    return Object.fromEntries(
      list.variables.map((v, _) => {
        if (typeof v === 'object') {
          const name = `${listName}${capitalize(v.name)}`
          const vars = parse(v, name);
          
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
  }

  const parsedVariables = parse(list);
  const name = list.name;
  const label = convertCamel(list.name);

  return { name, label, variables: parsedVariables }
}