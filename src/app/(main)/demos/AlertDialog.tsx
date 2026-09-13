'use client';

import { useAlertDialogContext } from "@/components/ui/alertDialog/AlertDialog";
import { ALERT_DIALOG_CONFIG, DialogConfig } from "@/config/dialog";
import { PrimaryButton } from "@/components/ui/button";
import { ToastData, useToastContext } from "@/components/ui/toast/Toast";
import { TOAST_MESSAGES } from "@/config/toasts";

export default function AlertDialogDemo() {
  const { openAlert } = useAlertDialogContext();
  const { addToast } = useToastContext();

  const demoDialogConfig = ALERT_DIALOG_CONFIG.demoDialog;
  const demoDialogToastData: ToastData = {
    title: TOAST_MESSAGES.alertDialogDemo.message.title,
    content: TOAST_MESSAGES.alertDialogDemo.message.description
  }

  const handleSubmit = () => {
    addToast(demoDialogToastData);
  }

  return (
    <div>
      <PrimaryButton 
        onClick={() => openAlert({...demoDialogConfig, action: handleSubmit})}
      >
        Alert Dialog
      </PrimaryButton>
    </div>
  )
}