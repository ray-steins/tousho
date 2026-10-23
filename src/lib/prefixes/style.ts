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

export const componentPrefixes = {
  component: {
    prefix: 'component',
    subprefixes: {
      global: {
        prefix: 'global'
      },
      specific: {
        prefix: 'specific'
      }
    }
  }
} as PrefixMap