'use client';

import { PrimaryButton } from "@/components/ui/button";
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";

export default function SnackbarDemo() {
  const { addSnackbar } = useSnackbarContext();

  const handleAddSnackbar = () => {
    addSnackbar({ text: 'Snacbkar Demo' });
  }

  return (
    <div>
      <PrimaryButton onClick={handleAddSnackbar}>
        Click me for a Snackbar
      </PrimaryButton>
    </div>
  )
} 