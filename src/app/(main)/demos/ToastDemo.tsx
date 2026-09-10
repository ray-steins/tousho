'use client'

import { GhostButton, PrimaryButton } from "@/components/ui/button";
import Toast, { ToastData } from "@/components/ui/toast/Toast"
import { useState } from "react"

export default function ToastDemo() {
  const [count, setCount] = useState(0);

  const ToastData: ToastData = {
    title: 'Toast Title'
  }

  return (
    <div>
      <PrimaryButton onClick={() => setCount((count) => count + 1)}>
        Click me!
      </PrimaryButton>
      {Array.from({ length: count }).map((_, i) => {
        return (
          <Toast key={i} data={ToastData}>
            Lorem ipsum dolor sit amet
          </Toast>
        )
      })}
    </div>
  )
}