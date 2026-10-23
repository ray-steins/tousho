import { AppendedParsedCSSVariables, CSSVariables, ParsedCSSVariableItem, ParsedCSSVariables } from "@/types/UI";
import { capitalize, convertCamel } from "./utils/stringUtils";

export function getVariable(variable: string) {
  return window.getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
}

export function retrieveCurrentVariableValue(
  item: ParsedCSSVariableItem
): AppendedParsedCSSVariables {
  const loop = (loopedList: ParsedCSSVariableItem | ParsedCSSVariables): Record<any, any> => {
    if ('variable' in loopedList && typeof loopedList.variable === 'string') {
      return { value: getVariable(loopedList.variable) };
    }

    return Object.entries(loopedList).reduce((result, [k, v]): Record<any, any> => {
      if (typeof v === 'object') {
        result[k] = loop(v);
      }

      return result;
    }, {})
  }

  return loop(item);
}

export function parseVariables(list: CSSVariables): ParsedCSSVariables {
  const parse = (list: CSSVariables, name?: string): ParsedCSSVariables => {
    const listName = name ?? list.name;

    return Object.fromEntries(
      list.variables.map(v => {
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
  const label = convertCamel(list.name);

  return { label, variables: parsedVariables }
}