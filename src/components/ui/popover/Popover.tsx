'use client';

import { Popover as RadixPopover } from 'radix-ui'
import { Cross2Icon } from "@radix-ui/react-icons";

import style from './popover.module.scss';

export function Popover({
  children,
  trigger
}: {
  children: React.ReactNode,
  trigger: React.ReactNode
}) {
  return (
    <RadixPopover.Root>
      <RadixPopover.Trigger asChild>
        <span>{ trigger }</span>
      </RadixPopover.Trigger>
      <RadixPopover.Portal>
        <RadixPopover.Content className={style['popover-content']} sideOffset={5}>
          { children }
          <RadixPopover.Close aria-label='close'>
            <Cross2Icon className={style['popover-content__close']} />
          </RadixPopover.Close>
          <RadixPopover.Arrow className={style['popover-content__arrow']}/>
        </RadixPopover.Content>
      </RadixPopover.Portal>
    </RadixPopover.Root>
  )
}