import { TypographyPaths, TypographyState } from "./Typography";
import { usePrefix } from "@/contexts/Prefix";
import { Input } from "@/components/ui/input/Input";
import { retrieveCurrentVariables } from "@/lib/style";

function TypographyInput({
  name,
  label,
  prefix,
  handleChange,
  ...props
}: {
  name: string
  label: string,
  handleChange: (key: string, value: string) => void
} & React.ComponentPropsWithoutRef<'input'>) {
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

export default function TypographyTab({
  path,
  currentTypography,
  setCurrentTypography
}: {
  path: TypographyPaths,
  currentTypography: TypographyState,
  setCurrentTypography: React.Dispatch<React.SetStateAction<TypographyState>>
}) {
  const { fieldNames } = usePrefix();

  const variableList = currentTypography[path];
  const regular = variableList.regular.value.replaceAll('rem', '');

  const typographyPrefixes: Record<TypographyPaths, string> = {
    size: fieldNames.globalTypographySize,
    weight: fieldNames.globalTypographyWeight
  }

  const handleChange = (key: string, value: string) => {
    const variable = variableList[key].variable;

    if (key === 'regular') {
      const cssValue = path === 'size' ? `${value}rem` : value

      setCurrentTypography((prev) => {
        const { step, ...rest } = prev[path].regular || {};

        return {
          ...prev,
          [path]: {
            ...prev[path],
            regular: { ...rest, value: cssValue }
          }
        }
      });

      document.documentElement.style.setProperty(variable, cssValue);
    } else {
      const cssValue = `calc(${regular}${path === 'size' ? 'rem' : ''} + ${value}${path === 'size' ? 'rem' : ''})`;

      setCurrentTypography((prev) => {
        return {...prev, [path]: {...prev[path], [key]: {...prev[path][key], step: value}}}
      });

      console.log(variable);

      document.documentElement.style.setProperty(variable, cssValue); 
    }
  }

  return (
    <>
      {Object.entries(variableList).map(([key, value]) => {
        const CSSTypographyKey = key as string;
        const inputValue = key === 'regular'
          ? variableList[CSSTypographyKey].value.replaceAll('rem', '')
          : variableList[CSSTypographyKey].step ?? '';

        return (
          <TypographyInput
            key={key}

            name={CSSTypographyKey}
            label={value.label}
            handleChange={handleChange}

            prefix={typographyPrefixes[path]}

            value={inputValue}
          />
        )
      })}
    </>
  )
}