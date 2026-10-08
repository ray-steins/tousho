'use client';

import { DropdownMenu as RadixDropdown } from "radix-ui";
import { createContext, useContext, useState } from "react";

type DropdownItem = (DropdownActionItem | DropdownSubItem) & {
  label: string
}

type DropdownActionItem = {
  action: () => void;
  items?: never;
}
type DropdownSubItem = {
  items: DropdownConfig
  action?: never
}

type DropdownContextType = {
  isOpen: boolean,
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
  data: DropdownConfig | null,
  openDropdown: (config: DropdownConfig) => void,
  closeDropdown: () => void,
}

export type DropdownConfig = Record<string, DropdownItem>;

const DropdownContext = createContext<DropdownContextType | null>(null);

export function useDropdownContext() {
  const ctx = useContext(DropdownContext);
  if (!ctx) {
    throw new Error('Dropdown must be used inside <Dropdown>');
  }

  return ctx;
}

function DropdownItem({ data }: { data: DropdownItem }) {
  if (data.items) {
    return (
      <RadixDropdown.Sub>
        <RadixDropdown.SubTrigger>
          {data.label}
        </RadixDropdown.SubTrigger>

        <RadixDropdown.Portal>
          <RadixDropdown.SubContent>
            {Object.values(data.items).map((item, i) => (
              <DropdownItem
                key={`${item.label}${i}`}
                data={item}
              />
            ))}
          </RadixDropdown.SubContent>
        </RadixDropdown.Portal>
      </RadixDropdown.Sub>
    );
  }

  return (
    <RadixDropdown.Item onClick={data.action}>
      {data.label}
    </RadixDropdown.Item>
  );
}

export function DropdownProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownData, setDropdownData] = useState<DropdownConfig | null>(null);

  const open = (newData: DropdownConfig) => {
    setDropdownData(newData);
    setIsOpen(true);
  }
  const close = () => {
    setIsOpen(false);
  }

  return (
    <DropdownContext.Provider value={{
      openDropdown: open,
      closeDropdown: close,
      data: dropdownData,
      isOpen,
      setIsOpen
    }}>
      { children }
    </DropdownContext.Provider>
  )
}

export default function Dropdown({ children }: { children: React.ReactNode }) {
  const { isOpen, setIsOpen, data } = useDropdownContext();

  return (
    <>
      { children }
    
      <RadixDropdown.Root open={isOpen} onOpenChange={setIsOpen}>
        <RadixDropdown.Portal>
          <RadixDropdown.Content>
            {data
              ? Object.values(data).map((v, i) => (
                  <DropdownItem key={`${v.label}${i}`} data={v} />
                ))
              : null}
          </RadixDropdown.Content>
        </RadixDropdown.Portal>
      </RadixDropdown.Root>
    </>
  )
}