'use client';

import { GhostButton, PrimaryButton } from "@/components/ui/button";
import Link from "next/link";

export default function MainPageClient() {
  const handleCreateNew = () => {
    
  }

  const handleImport = () => {

  }

  return (
    <>
      <Link href='/edit'><PrimaryButton>Create new style</PrimaryButton></Link>
      <GhostButton>Import style</GhostButton>
    </>
  )
}