'use client'

import { PrimaryButton } from "@/components/ui/button";
import { ToastData } from "@/components/ui/toast/Toast"
import Toast from "@/components/ui/toast/Toast";

export default function ToastDemo() {

  const ToastData: ToastData = {
    title: 'Toast Title'
  }

  return (
    <div>
      <Toast>
        <Toast.Trigger
          data={ToastData}
          content='Lorem Ipsum'
        >
          <PrimaryButton>Click me!</PrimaryButton>
        </Toast.Trigger>
      </Toast>
    </div>
  )
}