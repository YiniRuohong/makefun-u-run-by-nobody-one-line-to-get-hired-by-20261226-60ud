// log.ts - tiny console formatting helpers (kept short on purpose).
const ESC = "\u001b[";

export function bold(text: string): string {
  return `${ESC}1m${text}${ESC}0m`;
}

export function dim(text: string): string {
  return `${ESC}2m${text}${ESC}0m`;
}

export function label(name: string, value: string | number): string {
  return `${bold(name)}: ${value}`;
}
