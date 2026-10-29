'use client';

import { PrimaryButton } from "@/components/ui/button";
import { useDialogContext } from "@/components/ui/dialog/Dialog";
import Form from "@/components/ui/form/Form";
import { Input } from "@/components/ui/input/Input";
import { ToastData, useToastContext } from "@/components/ui/toast/Toast";
import { DIALOG_CONFIG } from "@/constants/dialog"
import { TOAST_MESSAGES } from "@/constants/toasts";
import { DialogData } from "@/types/Dialog";

function CreateFolderForm() {
  const { addToast } = useToastContext();
  const { closeDialog } = useDialogContext();

  const actionText = DIALOG_CONFIG.demoDialog.actionText;

  const toastData: ToastData = {
    title: TOAST_MESSAGES.dialogDemo.message.title,
    content: TOAST_MESSAGES.dialogDemo.message.description
  }  

  const createForm = async (_state: void, formData: FormData) => {
    addToast(toastData);

    console.log(formData);
    
    // once action is successful, close the dialog, if not, then maintain the dialog
    closeDialog();
  }

  return (
    <Form handleSubmit={createForm}>
      <Form.InputSection>
        <Input 
          name='name'
          label='Name'
        />
      </Form.InputSection>
      <Form.SubmitSection>
        <PrimaryButton type='submit'>{ actionText }</PrimaryButton>
      </Form.SubmitSection>
    </Form>
  )
}

export default function DialogDemo() {
  const { openDialog } = useDialogContext();

  const dialogConfig = DIALOG_CONFIG.demoDialog;
  const dialogData: DialogData = {
    ...dialogConfig,
    dialogContents: <CreateFolderForm />
  }

  return (
    <div>
      <PrimaryButton onClick={() => openDialog(dialogData)}>
        Dialog
      </PrimaryButton>
    </div>
  )
}