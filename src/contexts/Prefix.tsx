'use client';

import { globalPrefixes } from "@/lib/prefixes/style";
import { generateFieldNames, PrefixMap } from "@/lib/utils/prefix";
import { createContext, useContext, useMemo } from "react";

type PrefixContextType = {
  fieldNames: Record<string, string>;
  prefixMap: PrefixMap;
};

const PrefixContext = createContext<PrefixContextType | undefined>(undefined);

export function usePrefix() {
  const context = useContext(PrefixContext);

  if (!context) {
    throw new Error('usePrefixes must be used within a PrefixProvider');
  }

  return context;
}

export function PrefixProvider({
  children,
  prefixMap
}: {
  children: React.ReactElement,
  prefixMap?: PrefixMap
}) {
  const map = prefixMap || globalPrefixes;

  const fieldNames = useMemo(() => generateFieldNames(map), [map]);

  return (
    <PrefixContext.Provider value={{ fieldNames, prefixMap: map }}>
      { children }
    </PrefixContext.Provider>
  )
}