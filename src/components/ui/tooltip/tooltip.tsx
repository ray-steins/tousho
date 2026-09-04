'use client'

import { Tooltip as RadixTooltip } from "radix-ui";

export default function Tooltip({
  children,
  text
}: {
  children: React.ReactNode;
  text: string
}) {
  return (
    <>
      <RadixTooltip.Provider>
        <RadixTooltip.Root>
          <RadixTooltip.Trigger>
            { children }
          </RadixTooltip.Trigger>
        </RadixTooltip.Root>
        <RadixTooltip.Portal>
          <RadixTooltip.Content>
            { text }
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Provider>
    </>
  )
}