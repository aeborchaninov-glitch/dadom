export const phonePattern = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

export function formatPhone(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("7") || digits.startsWith("8")) digits = digits.slice(1);
  digits = digits.slice(0, 10);
  if (!digits) return "";
  if (digits.length < 4) return `+7 (${digits}`;
  if (digits.length < 7) return `+7 (${digits.slice(0, 3)}) ${digits.slice(3)}`;
  if (digits.length < 9) return `+7 (${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  return `+7 (${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 8)}-${digits.slice(8)}`;
}