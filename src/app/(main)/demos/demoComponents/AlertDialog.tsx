'use client';

import { useAlertDialogContext } from "@/components/ui/alertDialog/AlertDialog";
import { ALERT_DIALOG_CONFIG } from "@/constants/dialog";
import { PrimaryButton } from "@/components/ui/button";
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";

export default function AlertDialogDemo() {
  const { addSnackbar } = useSnackbarContext();
  const { openAlert } = useAlertDialogContext();

  const demoDialogConfig = ALERT_DIALOG_CONFIG.demoAlertDialog;

  const handleSubmit = () => {
    addSnackbar({ text: 'Confirm succcessful' })
  }

  return (
    <div>
      <PrimaryButton 
        onClick={() => openAlert({...demoDialogConfig, action: handleSubmit})}
      >
        Click me to open an Alert Dialog
      </PrimaryButton>
    </div>
  )
}