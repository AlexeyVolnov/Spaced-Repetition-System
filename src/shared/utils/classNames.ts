export function cl(
  cls: string,
  mods: Record<string, boolean | string> | {} = {},
  additional: (string|undefined)[] = []
): string {
  return [
    cls,
    ...Object.entries(mods || {})
      .filter(([_, value]) => value)
      .map(([key]) => key),
    ...additional.filter(Boolean).map(str=>str!.trim()),
  ].filter(Boolean).join(' ');
}
