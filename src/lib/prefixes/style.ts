import { PrefixMap } from "../utils/prefix";

export const globalPrefixes = {
  global: {
    prefix: 'global',
    subprefixes: {
      color: { prefix: 'color' },
      typography: {
      prefix: 'typography',
        subprefixes: {
          size: { prefix: 'size' },
          weight: { prefix: 'weight' }
        }
      }
    }
  } 
} as PrefixMap;