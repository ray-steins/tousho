'use client';

import { forwardRef } from 'react';
import { UIComponentSizes, ButtonVariants } from "@/types/UI"
import btnStyle from './button.module.scss';

export type ButtonProps = {
  variant: ButtonVariants
  interactive?: boolean,
  size?: UIComponentSizes
} & React.ComponentProps<'button'>;

const _Button = forwardRef<HTMLButtonElement, ButtonProps>(function _Button({
  className,
  size = 'm',
  variant,
  children,
  interactive = true,
  ...props
}, ref) {
  const classes = [
    btnStyle['btn'],
    btnStyle[`btn--${size}`],
    btnStyle[`btn--${variant}`],
    btnStyle[`btn--${variant}${interactive ? '--interactive' : ''}`],
    className
  ].filter(Boolean).join(' ');

  return (
    <button 
      ref={ref}
      className={classes}
      {...props}
    >
      { children }
    </button>
  )
});

export default _Button;