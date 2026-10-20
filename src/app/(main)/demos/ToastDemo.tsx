'use client'

import { PrimaryButton } from "@/components/ui/button";
import { ToastData, useToastContext } from "@/components/ui/toast/Toast"
import { TOAST_MESSAGES } from "@/constants/toasts";

export default function ToastDemo() {
  const { addToast } = useToastContext();

  const ToastData: ToastData = {
    title: TOAST_MESSAGES.demo.demoMessage.title,
    content: TOAST_MESSAGES.demo.demoMessage.description
  }

  const handleClick = () => {
    addToast(ToastData)
  }

  return (
    <div>
      <PrimaryButton onClick={handleClick}>Click me for a Toast!</PrimaryButton>
    </div>
  )
}