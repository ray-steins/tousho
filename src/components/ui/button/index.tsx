'use client';

import { forwardRef } from 'react';
import _Button from "./_button";
import { ButtonProps } from "./_button";
import { ButtonVariants } from "@/types/UI";

function createActionButtonVariant(variant: ButtonVariants) {
  return forwardRef<HTMLButtonElement, Omit<ButtonProps, 'variant'>>((props, ref) => {
    return <_Button ref={ref} variant={variant} {...props} />
  });
}

export const PrimaryButton = createActionButtonVariant('primary');
export const GhostButton = createActionButtonVariant('ghost');
export const BlankButton = createActionButtonVariant('blank');