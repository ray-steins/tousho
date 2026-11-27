'use client';

import Link from "next/link";

export default function MainPageClient() {
  return (
    <div>
      <h1>Welcome to Tousho!</h1>
      <Link href='/demos'>See component demos</Link>
    </div>
  )
}