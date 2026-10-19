'use client';

import { TabProps } from "@/types/Tab";
import TypographySize from "./size/TypographySize";
import { Tab } from "@/components/contianers/tab/Tab";

export default function Typography({ prefix }: { prefix: string }) {
  const TypographyTabs: TabProps = {
    label: 'Typography Tabs',
    tabs: [
      {
        name: 'Size',
        component: <TypographySize prefix={prefix} />,
        force: true
      }
    ]
  }

  return (
    <>
      <Tab data={TypographyTabs}/>
    </>
  )
}