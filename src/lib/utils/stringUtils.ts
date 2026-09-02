export function capitalize(str: string) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function titleCase(str: string) {
  if (!str) return "";
  return str
  .toLowerCase()
  .split(' ')
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(' ');
}

export function neutralizeString(str: string) {
  if (!str) return "";
  return str    
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-');
}

export function intComma(str: string) {
  if (!str) return "";
  let arr = str.split("").reverse().filter(a => a !== ',');
  let i = -1

  for (const c of arr) {
    i ++;
    if (i !== 0 && i < arr.length - 1 && (i + 1) % 3 === 0) {
      arr[i] = ',' + arr[i] 
    }
  }

  return(arr.reverse().join(''));
}

export function flattenObject(obj: Record<string, any>, prefix?: string): Record<string, any> {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(acc, flattenObject(value, key));
    } else {
      acc[key] = value;
    }

    return acc;
  }, {} as Record<string, any>);
};