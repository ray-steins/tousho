'use client';

import { PrimaryButton } from "@/components/ui/button";
import { Popover } from "@/components/ui/popover/Popover";

export default function PopoverDemo() {
  return (
    <div>
      <Popover
        trigger={
          <PrimaryButton>Click me to open a Popover</PrimaryButton>
        }
      >
        <p>
          A UI popover is a temporary, floating container that appears above a page or screen next to a trigger element (like a button or icon) to show contextual information or quick actions          
        </p>
      </Popover>
    </div>
  )
}