'use client';

import { AlertDialog as RadixAlertDialog } from "radix-ui";
import { BlankButton, PrimaryButton } from "../button";
import { createContext, SetStateAction, useContext, useState } from "react";
import { DialogConfig } from "@/config/dialog";

import style from './dialog.module.scss';

type DialogData = DialogConfig & {
  action?: () => void | Promise<void>,  
}

type AlertDialogContextType = {
  isOpen: boolean,
  setIsOpen: React.Dispatch<SetStateAction<boolean>>
  data: DialogData | null,
  openAlert: (config: DialogData) => void,
  closeAlert: () => void,
};

const AlertDialogContext = createContext<AlertDialogContextType | null>(null);

export function useAlertDialogContext() {
  const ctx = useContext(AlertDialogContext);
  if (!ctx) {
    throw new Error('AlertDialog components must be used inside of <AlertDialog>');
  }

  return ctx;
}

export function AlertDialogProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [dialogData, setDialogData] = useState<DialogData | null>(null);

  const open = (newData: DialogData) => {
    setDialogData(newData);
    setIsOpen(true);
  }
  const close = () => {
    setIsOpen(false);
  }

  return (
    <>
      <AlertDialogContext.Provider value={{
        openAlert: open,
        closeAlert: close,
        data: dialogData,
        isOpen,
        setIsOpen
      }}>
        { children }
      </AlertDialogContext.Provider>
    </>    
  )
}

export default function AlertDialog({
  children
}: {
  children: React.ReactNode
}) {
  const { isOpen, setIsOpen, data } = useAlertDialogContext();

  return (
    <>
      { children }

      <RadixAlertDialog.Root open={isOpen} onOpenChange={setIsOpen}>
        <RadixAlertDialog.Portal>
          <RadixAlertDialog.Overlay className={style['overlay']}>
            <RadixAlertDialog.Content className={style['overlay__content']}>
              {data && (
                <>
                  <div className={style['overlay__content__details']}>
                    <RadixAlertDialog.Title 
                      className={style['overlay__content__details__title']}
                    >
                      { data.title }
                    </RadixAlertDialog.Title>
                    <RadixAlertDialog.Description 
                      className={style['overlay__content__details__description']}
                    >
                        { data.description }
                    </RadixAlertDialog.Description>
                  </div>
                  <div className={style['overlay__content__buttons']}>
                    <RadixAlertDialog.Cancel asChild>
                      <BlankButton>{ data.cancelText || 'Cancel' } </BlankButton>
                    </RadixAlertDialog.Cancel>
                    <RadixAlertDialog.Action asChild>
                      <PrimaryButton onClick={data.action}>{ data.actionText || 'Confirm' }</PrimaryButton>
                    </RadixAlertDialog.Action>
                  </div>
                </>
              )}
            </RadixAlertDialog.Content>
          </RadixAlertDialog.Overlay>
        </RadixAlertDialog.Portal>
      </RadixAlertDialog.Root>  
    </>
  )
}