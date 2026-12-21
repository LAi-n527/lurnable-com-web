import { formatTitle } from "./titles";

/** formatTitle, but our own domain names stay lower case ("Visit lurnable.ai", not "Lurnable.ai"). */
export function title(text: string): string {
  return formatTitle(text).replace(/\b(Lurnable|Linkuble|Skilluble|Clued)\.(ai|app|com|media)\b/g, (m) => m.toLowerCase());
}
