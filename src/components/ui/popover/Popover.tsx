'use client';

import { Popover } from 'radix-ui'
import { Cross2Icon } from "@radix-ui/react-icons";

import style from './popover.module.scss';

export function TestPopover({
  children,
  trigger
}: {
  children: React.ReactNode,
  trigger: React.ReactNode
}) {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <span>{ trigger }</span>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className={style['popover-content']} sideOffset={5}>
          { children }
          <Popover.Close aria-label='close'>
            <Cross2Icon className={style['popover-content__close']} />
          </Popover.Close>
          <Popover.Arrow className={style['popover-content__arrow']}/>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}