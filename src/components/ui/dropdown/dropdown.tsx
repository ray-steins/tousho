'use client';

import { DropdownMenu as RadixDropdown } from "radix-ui";

import style from './dropdown.module.scss';
import { CheckIcon, ChevronRightIcon, DotFilledIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import { neutralizeString } from "@/lib/utils/stringUtils";

import { DropdownConfig, DropdownItemProps } from "@/types/Dropdown";

function DropdownItem({
  data,
  checklist,
  toggledRadioList,
  setChecklist,
  setToggledRadioList
}: {
  data: DropdownItemProps,
  checklist: Record<string, boolean>,
  toggledRadioList: Record<string, string>,
  setChecklist: React.Dispatch<React.SetStateAction<Record<string, boolean>>>,
  setToggledRadioList: React.Dispatch<React.SetStateAction<Record<string, string>>>
}) {
  switch (data.type) {
    case 'group': {
      return (
        <div className={style['group']}>
          {data.label ? (
              <RadixDropdown.Label className={style['group__label']}>
                { data.label }
              </RadixDropdown.Label>
            ): null 
          }
          <RadixDropdown.Group>
            {Object.entries(data.items).map(([key, item]) => {
              return (
                <DropdownItem 
                  data={item} 
                  key={key}

                  checklist={checklist}
                  toggledRadioList={toggledRadioList}

                  setChecklist={setChecklist}
                  setToggledRadioList={setToggledRadioList}                  
                />
              )
            })}
          </RadixDropdown.Group>
        </div>
      )
    }
    case 'sub':
      return (
        <RadixDropdown.Sub>
          <RadixDropdown.SubTrigger className={style['sub-trigger']}>
            <span>{ data.label }</span>
            <div className={style['sub-trigger__right-slot']}>
              <ChevronRightIcon />
            </div>
          </RadixDropdown.SubTrigger>

          <RadixDropdown.Portal>
            <RadixDropdown.SubContent className={style['content']}>
              {Object.entries(data.items).map(([key, item]) => (
                <DropdownItem 
                  data={item} 
                  key={key}

                  checklist={checklist}
                  toggledRadioList={toggledRadioList}

                  setChecklist={setChecklist}
                  setToggledRadioList={setToggledRadioList}                  
                />
              ))}
            </RadixDropdown.SubContent>
          </RadixDropdown.Portal>
        </RadixDropdown.Sub>          
      );
    case 'radio-group':
      return (
        <div className={style['group']}>
          {data.label ? (
            <RadixDropdown.Label className={style['group__label']}>
              { data.label }
            </RadixDropdown.Label>
          ) : null}
          <RadixDropdown.RadioGroup
            value={toggledRadioList[data.id]}
            onValueChange={(value: string) => {
              setToggledRadioList(prev => ({...prev, [data.id]: value}))
            }}
          >
            {Object.entries(data.items).map(([key, item]) => {
              return item.value ? (
                <RadixDropdown.RadioItem 
                  key={key} 
                  value={item.value}

                  className={style['item']}
                >
                  <RadixDropdown.ItemIndicator>
                    <DotFilledIcon />
                  </RadixDropdown.ItemIndicator>
                  { item.label }
                </RadixDropdown.RadioItem>
              ) : null
            })}
          </RadixDropdown.RadioGroup>
        </div>
      );
    case 'checkbox':
      const id = data.id ?? neutralizeString(data.value)
      const checkedValue = checklist[id];

      return (
        <RadixDropdown.CheckboxItem 
          className={style['item']}

          checked={checkedValue}
          onCheckedChange={(checked: boolean) => {
            setChecklist(prev => ({ ...prev, [id]: checked }));
          }}
        >
          <RadixDropdown.ItemIndicator>
            <CheckIcon />
          </RadixDropdown.ItemIndicator>
          { data.label }
        </RadixDropdown.CheckboxItem>
      )
    default:
      return (
        <RadixDropdown.Item     
          onSelect={data.action}
          className={style['item']}

          {...data.props}
        >
          { data.label }
        </RadixDropdown.Item>
      );
  }
}

function Trigger({ children }: { children: React.ReactNode }) {
  return (
    <RadixDropdown.Trigger asChild>
      { children }
    </RadixDropdown.Trigger>
  )
}

function extractCheckboxes(
  config: DropdownConfig,
): Record<string, boolean> {
  const checkboxes: Record<string, boolean> = {};

  function traverse(obj: DropdownConfig) {
    for (const [_, item] of Object.entries(obj)) {
      if (item.type === 'checkbox') {
        const id = item.id ?? neutralizeString(item.value)

        checkboxes[id] = false;
      }

      if (item.items) {
        traverse(item.items as DropdownConfig);
      }
    }
  }

  traverse(config);
  return checkboxes;
}

function extreactRadioGroups(
  config: DropdownConfig
): Record<string, string> {
  const radioGroups: Record<string, string> = {}

  function traverse(obj: DropdownConfig) {
    for (const [_, item] of Object.entries(obj)) {
      if (item.type === 'radio-group') {
        const firstItemId = Object.values(item.items)[0].id ?? neutralizeString(Object.values(item.items)[0].value); 

        radioGroups[item.id] = firstItemId;
      }

      if (item.items) {
        traverse(item.items as DropdownConfig);
      }
    }
  }

  traverse(config);
  return radioGroups
}
 
export default function Dropdown({
  children,
  config
}: {
  children: React.ReactNode,
  config: DropdownConfig,
}) {
  const [checklist, setChecklist] = useState<Record<string, boolean>>(extractCheckboxes(config));
  const [toggledRadioList, setToggledRadioList] = useState<Record<string, string>>(extreactRadioGroups(config));

  return (
    <>  
      <RadixDropdown.Root open>
        { children }
        
        <RadixDropdown.Portal>
          <RadixDropdown.Content className={style['content']} sideOffset={6}>
            {config
              ? Object.values(config).map((v, i) => (
                  <DropdownItem 
                    key={`${v.label}${i}`} 
                    data={v}

                    checklist={checklist}
                    toggledRadioList={toggledRadioList}

                    setChecklist={setChecklist}
                    setToggledRadioList={setToggledRadioList}
                  />
                ))
              : null}
            <RadixDropdown.Arrow className={style['arrow']}/>
          </RadixDropdown.Content>
        </RadixDropdown.Portal>
      </RadixDropdown.Root>
    </>
  )
}

Dropdown.Trigger = Trigger;