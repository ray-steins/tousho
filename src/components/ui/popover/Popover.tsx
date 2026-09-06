'use client';

import { Popover as RadixPopover } from 'radix-ui'
import { Cross2Icon } from "@radix-ui/react-icons";
import { ComponentPropsWithoutRef } from 'react';

import style from './popover.module.scss';

type PopoverProps = ComponentPropsWithoutRef<typeof RadixPopover.Root> & {
  trigger: React.ReactNode;
  contentProps?: ComponentPropsWithoutRef<typeof RadixPopover.Content>;
  showClose?: boolean;
};

export function Popover({
  children,
  trigger,
  contentProps,
  showClose=false,
  ...rootProps
}: PopoverProps) {
  return (
    <RadixPopover.Root {...rootProps}>
      <RadixPopover.Trigger asChild>
        <span>{ trigger }</span>
      </RadixPopover.Trigger>
      <RadixPopover.Portal>
        <RadixPopover.Content
         className={style['popover-content']} 
         sideOffset={5}

         {...contentProps}
        >
          { children }
          {showClose && (
            <RadixPopover.Close aria-label="Close" className={style['popover-content__close']}>
              <Cross2Icon />
            </RadixPopover.Close>
          )}
          <RadixPopover.Arrow className={style['popover-content__arrow']}/>
        </RadixPopover.Content>
      </RadixPopover.Portal>
    </RadixPopover.Root>
  )
}