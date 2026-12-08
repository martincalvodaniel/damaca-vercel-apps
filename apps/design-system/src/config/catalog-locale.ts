"use client"

import { createContext, useContext } from "react"
import { type CatalogLocale, catalogMessages } from "./catalog-messages"

export const CatalogLanguage = createContext<CatalogLocale>("es")

export function useCatalogMessages() {
  return catalogMessages[useContext(CatalogLanguage)]
}
