export function cl(
  cls: string,
  mods: Record<string, boolean | string> | {} = {},
  additional: string[] = []
): string {
  return [
    cls,
    ...Object.entries(mods || {})
      .filter(([_, value]) => value)
      .map(([key]) => key),
    ...additional.map(str=>str.trim()).filter(Boolean),
  ].filter(Boolean).join(' ');
}
