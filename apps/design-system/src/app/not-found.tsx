"use client"

import Link from "next/link"
import { useCatalogMessages } from "@/config/catalog-locale"

export default function NotFound() {
  const { notFound } = useCatalogMessages()

  return (
    <div className="section-intro">
      <h1>{notFound.title}</h1>
      <Link href="/">{notFound.home}</Link>
    </div>
  )
}
