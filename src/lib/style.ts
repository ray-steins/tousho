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
      return { value: getVariable(loopedList.variable), variable: loopedList.variable };
    }

    return Object.entries(loopedList).reduce((acc, [k, v]): Record<any, any> => {
      if (typeof v === 'object') {
        acc[k] = loop(v);
      }

      return acc;
    }, {})
  }

  return loop(item);
}

export function retrieveCurrentVariableValueFlat(
  item: ParsedCSSVariableItem
): Record<string, string> {
  const base = retrieveCurrentVariableValue(item);
  const flattened: Record<string, any> = {};

  const loop = (list: AppendedParsedCSSVariables) => {
    Object.entries(list).map(([k, v]) => {
      if ('value' in v && 'variable' in v) {
        flattened[v.variable as string] = v.value;

        return;
      }
      const variables = v.variables;

      loop(variables as AppendedParsedCSSVariables);
    })
  }

  loop(base);

  return flattened;
}

export function parseVariables(variableData: {
  list: CSSVariables
  name: string
}) {
  const { list, name } = variableData;

  const parse = (list: CSSVariables, passedName?: string): ParsedCSSVariables => {
    const listName = passedName ?? name;

    return Object.fromEntries(
      list.map(v => {
        if ('variables' in v) {
          const name = `${listName}${capitalize(v.name)}`;
          const variables = parse(v.variables, name);

          return [v.name, {
            label: convertCamel(v.name),
            variables
          }]
        } else {
          const label = convertCamel(v.name);
          const cssVariable = `--${convertCamel(listName, 'dash')}-${convertCamel(v.name, 'dash')}`;
          const type = v.type ?? 'number'

          return [v.name, {
            label,
            variable: cssVariable,
            type
          }]
        }
      })
    )
  }

  const parsedVariables = parse(list);
  const label = convertCamel(name);

  return { label, variables: parsedVariables }
}