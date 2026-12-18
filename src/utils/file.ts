/** Whether `file` matches a native `accept` list: extensions (`.png`), wildcards (`image/*`) or MIME types */
export function matchesAccept(file: File, accept?: string): boolean {
  if (!accept) return true;
  return accept
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean)
    .some((pattern) => {
      if (pattern.startsWith("."))
        return file.name.toLowerCase().endsWith(pattern);
      if (pattern.endsWith("/*"))
        return file.type.toLowerCase().startsWith(pattern.slice(0, -1));
      return file.type.toLowerCase() === pattern;
    });
}

/** Fills `{name}` and `{max}` in an error message */
export function fillMessage(template: string, file?: File, max?: number) {
  return template
    .replaceAll("{name}", file?.name ?? "")
    .replaceAll("{max}", String(max ?? ""));
}
