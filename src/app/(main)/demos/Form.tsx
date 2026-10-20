'use client';

import { PrimaryButton } from "@/components/ui/button";
import Form from "@/components/ui/form/Form";
import { Input } from "@/components/ui/input/Input";
import Toast, { ToastData, useToastContext } from "@/components/ui/toast/Toast";
import { TOAST_MESSAGES } from "@/constants/toasts";

export default function FormDemo() {
  const { addToast } = useToastContext();

  const FormToastData: Record<'success' | 'fail', ToastData> = {
    success: {
      title: TOAST_MESSAGES.formDemo.success.title,
      content: TOAST_MESSAGES.formDemo.success.description
    },
    fail: {
      title: TOAST_MESSAGES.formDemo.fail.title,
      content: TOAST_MESSAGES.formDemo.fail.description
    }
  }

  const handleSubmit = async (_state: void, formData: FormData) => {
    await new Promise(r => setTimeout(r, 2000));

    addToast(FormToastData.fail);

    return false;
  }

  return (
    <>
      <Form handleSubmit={handleSubmit} persist>
        <Form.InputSection>
          <Input name='test' label='Test'/>
        </Form.InputSection>
        <Form.SubmitSection>
          <PrimaryButton type='submit'>Submit</PrimaryButton>
        </Form.SubmitSection>
      </Form>
    </>
  )
}