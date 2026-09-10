'use client';

import { ComponentPropsWithoutRef } from "react";

import { Toast as RadixToast } from "radix-ui";
import { Cross2Icon } from "@radix-ui/react-icons";

import style from './toast.module.scss';

export type ToastData = {
  title: React.ReactNode,
  action?: {
    altText: string,
    component: React.ReactNode
  },
}

type ToastProps = ComponentPropsWithoutRef<typeof RadixToast.Root> & {
  data: ToastData
}

export default function Toast({
  data,
  children,
  ...props
}: ToastProps) {
  return (
    <>
      <RadixToast.Root className={style['toast-root']} {...props}>
        <RadixToast.Title 
          asChild 
          className={style['toast-root__title']}
        >
          <div>
            { data.title }
          </div>
        </RadixToast.Title>
        <RadixToast.Description 
          asChild 
          className={style['toast-root__description']}
        >
          <div>
            { children }
          </div>
        </RadixToast.Description>
        {data.action && (
          <RadixToast.Action 
            altText={data.action.altText}
            className={style['toast-root__action']}
            asChild
          >
            { data.action.component }
          </RadixToast.Action>
        )}
        {!data.action && (
          <RadixToast.Close className={style['toast-root__close']} asChild>
            <Cross2Icon />
          </RadixToast.Close>
        )}
      </RadixToast.Root>
      <RadixToast.Viewport className={style['toast-viewport']}/>
    </>
  )
}