export function capitalizeString(arg: string) {
  return arg[0].toUpperCase() + arg.slice(1);
}

export function getAllUniqueTags(tagsList: string[][]) {
  return Array.from(new Set(tagsList.flat()));
}
